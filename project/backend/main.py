from fastapi import FastAPI, File, UploadFile, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from pydantic import BaseModel, EmailStr
from sqlalchemy.orm import Session
from typing import Optional, List
import pickle
import numpy as np
import os
from datetime import timedelta

from database import init_db, get_db, User, CropPrediction, WeatherPrediction, PestDetection
from auth import (
    get_password_hash, authenticate_user, create_access_token,
    get_current_user, ACCESS_TOKEN_EXPIRE_MINUTES
)

# Initialize database
init_db()

app = FastAPI(title="GenFarm API", version="1.0.0")

# CORS - Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load pickle files (ML models)
MODELS_DIR = "models"

crop_model = None
weather_model = None
pest_model = None

try:
    if os.path.exists(f"{MODELS_DIR}/crop_model.pkl"):
        with open(f"{MODELS_DIR}/crop_model.pkl", "rb") as f:
            crop_model = pickle.load(f)
        print("✅ Crop model loaded successfully")
except Exception as e:
    print(f"⚠️  Warning: Could not load crop_model.pkl - {e}")

try:
    if os.path.exists(f"{MODELS_DIR}/weather_model.pkl"):
        with open(f"{MODELS_DIR}/weather_model.pkl", "rb") as f:
            weather_model = pickle.load(f)
        print("✅ Weather model loaded successfully")
except Exception as e:
    print(f"⚠️  Warning: Could not load weather_model.pkl - {e}")

try:
    if os.path.exists(f"{MODELS_DIR}/pest_model.pkl"):
        with open(f"{MODELS_DIR}/pest_model.pkl", "rb") as f:
            pest_model = pickle.load(f)
        print("✅ Pest model loaded successfully")
except Exception as e:
    print(f"⚠️  Warning: Could not load pest_model.pkl - {e}")

# Request Models
class UserSignup(BaseModel):
    name: str
    email: EmailStr
    mobile: str
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    mobile: str
    is_active: bool
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

class CropPredictionRequest(BaseModel):
    nitrogen: float
    phosphorus: float
    potassium: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float

class CropPredictionResponse(BaseModel):
    crop: str
    confidence: float
    recommendation: str
    prediction_id: int

class WeatherRequest(BaseModel):
    location: str
    date: Optional[str] = None

class WeatherResponse(BaseModel):
    location: str
    forecast: str
    temperature: str
    humidity: str
    rainfall: str
    prediction_id: int

# ========== AUTH ENDPOINTS ==========

@app.post("/api/auth/signup", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def signup(user_data: UserSignup, db: Session = Depends(get_db)):
    """Register a new user"""
    # Check if email exists
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Check if mobile exists
    existing_mobile = db.query(User).filter(User.mobile == user_data.mobile).first()
    if existing_mobile:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Mobile number already registered"
        )
    
    # Create new user
    hashed_password = get_password_hash(user_data.password)
    new_user = User(
        name=user_data.name,
        email=user_data.email,
        mobile=user_data.mobile,
        password_hash=hashed_password
    )
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return new_user

@app.post("/api/auth/login", response_model=Token)
async def login(login_data: UserLogin, db: Session = Depends(get_db)):
    """Login user and return JWT token"""
    user = authenticate_user(db, login_data.email, login_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.id}, expires_delta=access_token_expires
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }

@app.get("/api/auth/me", response_model=UserResponse)
async def get_current_user_info(current_user: User = Depends(get_current_user)):
    """Get current user information"""
    return current_user

# ========== ML PREDICTION ENDPOINTS ==========

@app.post("/api/predict/crop", response_model=CropPredictionResponse)
async def predict_crop(
    request: CropPredictionRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Predict crop recommendation based on soil data"""
    if crop_model is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Crop prediction model not available. Please add crop_model.pkl to models/ folder."
        )
    
    try:
        # Prepare input data
        features = np.array([[
            request.nitrogen,
            request.phosphorus,
            request.potassium,
            request.temperature,
            request.humidity,
            request.ph,
            request.rainfall
        ]])
        
        # Predict
        prediction = crop_model.predict(features)[0]
        probability = crop_model.predict_proba(features)[0].max()
        
        # Save prediction to database
        db_prediction = CropPrediction(
            user_id=current_user.id,
            nitrogen=request.nitrogen,
            phosphorus=request.phosphorus,
            potassium=request.potassium,
            temperature=request.temperature,
            humidity=request.humidity,
            ph=request.ph,
            rainfall=request.rainfall,
            predicted_crop=prediction,
            confidence=float(probability)
        )
        db.add(db_prediction)
        db.commit()
        db.refresh(db_prediction)
        
        return {
            "crop": prediction,
            "confidence": float(probability),
            "recommendation": f"Based on soil analysis, {prediction} is recommended for your farm.",
            "prediction_id": db_prediction.id
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Prediction error: {str(e)}"
        )

@app.post("/api/predict/weather", response_model=WeatherResponse)
async def predict_weather(
    request: WeatherRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get weather prediction for a location"""
    # If model available, use it; otherwise return mock data
    if weather_model:
        try:
            # Use weather model to predict
            # prediction = weather_model.predict(...)
            forecast = "Partly Cloudy"
            temp = "28°C"
            humidity = "65%"
            rainfall = "5mm"
        except Exception as e:
            forecast = "Sunny"
            temp = "28°C"
            humidity = "65%"
            rainfall = "0mm"
    else:
        # Mock data when model not available
        forecast = "Sunny"
        temp = "28°C"
        humidity = "65%"
        rainfall = "0mm"
    
    # Save prediction to database
    db_prediction = WeatherPrediction(
        user_id=current_user.id,
        location=request.location,
        forecast=forecast,
        temperature=temp,
        humidity=humidity,
        rainfall=rainfall
    )
    db.add(db_prediction)
    db.commit()
    db.refresh(db_prediction)
    
    return {
        "location": request.location,
        "forecast": forecast,
        "temperature": temp,
        "humidity": humidity,
        "rainfall": rainfall,
        "prediction_id": db_prediction.id
    }

@app.post("/api/predict/pest")
async def detect_pest(
    image: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Detect pest from uploaded image"""
    # TODO: Process image with pest detection model
    # For now, return mock data
    
    detected_pest = "Aphids"
    confidence = 0.85
    treatment = "Use neem oil spray. Apply early morning for best results."
    
    # Save detection to database
    db_detection = PestDetection(
        user_id=current_user.id,
        image_path=f"uploads/{image.filename}",
        detected_pest=detected_pest,
        confidence=confidence,
        treatment=treatment
    )
    db.add(db_detection)
    db.commit()
    db.refresh(db_detection)
    
    return {
        "pest": detected_pest,
        "confidence": confidence,
        "treatment": treatment,
        "detection_id": db_detection.id
    }

# ========== USER HISTORY ENDPOINTS ==========

@app.get("/api/user/predictions/crop")
async def get_crop_predictions(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    limit: int = 10
):
    """Get user's crop prediction history"""
    predictions = db.query(CropPrediction).filter(
        CropPrediction.user_id == current_user.id
    ).order_by(CropPrediction.created_at.desc()).limit(limit).all()
    
    return predictions

@app.get("/api/user/predictions/weather")
async def get_weather_predictions(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    limit: int = 10
):
    """Get user's weather prediction history"""
    predictions = db.query(WeatherPrediction).filter(
        WeatherPrediction.user_id == current_user.id
    ).order_by(WeatherPrediction.created_at.desc()).limit(limit).all()
    
    return predictions

@app.get("/api/user/detections/pest")
async def get_pest_detections(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    limit: int = 10
):
    """Get user's pest detection history"""
    detections = db.query(PestDetection).filter(
        PestDetection.user_id == current_user.id
    ).order_by(PestDetection.created_at.desc()).limit(limit).all()
    
    return detections

# ========== HEALTH CHECK ==========

@app.get("/api/health")
async def health():
    """Check API health and model status"""
    return {
        "status": "ok",
        "models_loaded": {
            "crop_model": crop_model is not None,
            "weather_model": weather_model is not None,
            "pest_model": pest_model is not None
        }
    }

@app.get("/")
async def root():
    """API root endpoint"""
    return {
        "message": "GenFarm API",
        "version": "1.0.0",
        "docs": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
