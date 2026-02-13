# Complete Backend & Frontend Integration Examples

## Frontend: API Service (`src/services/api.js`)

✅ Already created! See `src/services/api.js`

---

## Frontend: Update Login Component

✅ Updated! See `src/pages/Login.jsx` - now connects to backend

---

## Backend: FastAPI Example (`backend/main.py`)

Create `backend/main.py`:

```python
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import numpy as np
from typing import Optional
import os

app = FastAPI(title="GenFarm API")

# CORS - Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load pickle files (ML models)
MODELS_DIR = "models"

try:
    # Load crop recommendation model
    with open(f"{MODELS_DIR}/crop_model.pkl", "rb") as f:
        crop_model = pickle.load(f)
except FileNotFoundError:
    crop_model = None
    print("Warning: crop_model.pkl not found")

try:
    # Load weather prediction model
    with open(f"{MODELS_DIR}/weather_model.pkl", "rb") as f:
        weather_model = pickle.load(f)
except FileNotFoundError:
    weather_model = None
    print("Warning: weather_model.pkl not found")

# Request Models
class CropPredictionRequest(BaseModel):
    nitrogen: float
    phosphorus: float
    potassium: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float

class WeatherRequest(BaseModel):
    location: str
    date: Optional[str] = None

class LoginRequest(BaseModel):
    email: str
    password: str

class SignupRequest(BaseModel):
    name: str
    email: str
    mobile: str
    password: str

# Auth Endpoints
@app.post("/api/auth/login")
async def login(request: LoginRequest):
    # TODO: Add real authentication (JWT, database check)
    # For now, placeholder
    if request.email and request.password:
        return {
            "token": "fake-jwt-token",
            "user": {"name": "Farmer", "email": request.email}
        }
    raise HTTPException(status_code=401, detail="Invalid credentials")

@app.post("/api/auth/signup")
async def signup(request: SignupRequest):
    # TODO: Save to database, hash password
    return {
        "message": "Account created successfully",
        "user": {"name": request.name, "email": request.email}
    }

# ML Model Endpoints
@app.post("/api/predict/crop")
async def predict_crop(request: CropPredictionRequest):
    if crop_model is None:
        raise HTTPException(status_code=503, detail="Crop model not available")
    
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
    
    return {
        "crop": prediction,
        "confidence": float(probability),
        "recommendation": f"Based on soil analysis, {prediction} is recommended."
    }

@app.post("/api/predict/weather")
async def predict_weather(request: WeatherRequest):
    if weather_model is None:
        # Fallback if model not available
        return {
            "location": request.location,
            "forecast": "Sunny",
            "temperature": "28°C",
            "humidity": "65%",
            "rainfall": "0mm"
        }
    
    # Use model to predict
    # prediction = weather_model.predict(...)
    return {
        "location": request.location,
        "forecast": "Partly Cloudy",
        "temperature": "28°C",
        "humidity": "65%",
        "rainfall": "5mm"
    }

@app.post("/api/predict/pest")
async def detect_pest(image: UploadFile = File(...)):
    # TODO: Load pest detection model from pickle
    # For now, placeholder
    return {
        "pest": "Aphids",
        "confidence": 0.85,
        "treatment": "Use neem oil spray"
    }

@app.get("/api/health")
async def health():
    return {"status": "ok", "models_loaded": crop_model is not None}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

---

## Backend: Flask Alternative (`backend/app.py`)

```python
from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np

app = Flask(__name__)
CORS(app)  # Allow React frontend

# Load models
try:
    with open("models/crop_model.pkl", "rb") as f:
        crop_model = pickle.load(f)
except FileNotFoundError:
    crop_model = None

@app.route("/api/auth/login", methods=["POST"])
def login():
    data = request.json
    # TODO: Real auth
    return jsonify({"token": "fake", "user": {"email": data["email"]}})

@app.route("/api/predict/crop", methods=["POST"])
def predict_crop():
    data = request.json
    if crop_model is None:
        return jsonify({"error": "Model not available"}), 503
    
    features = np.array([[
        data["nitrogen"], data["phosphorus"], data["potassium"],
        data["temperature"], data["humidity"], data["ph"], data["rainfall"]
    ]])
    
    prediction = crop_model.predict(features)[0]
    return jsonify({"crop": prediction, "confidence": 0.85})

if __name__ == "__main__":
    app.run(port=8000, debug=True)
```

---

## Environment Variables (`.env`)

Create `project/.env`:
```
VITE_API_URL=http://localhost:8000
```

---

## Running Backend

### FastAPI:
```bash
cd backend
uvicorn main:app --reload --port 8000
```

### Flask:
```bash
cd backend
python app.py
```

---

## Testing APIs

Use Postman or curl:
```bash
curl -X POST http://localhost:8000/api/predict/crop \
  -H "Content-Type: application/json" \
  -d '{"nitrogen": 50, "phosphorus": 40, "potassium": 30, "temperature": 25, "humidity": 60, "ph": 6.5, "rainfall": 100}'
```
