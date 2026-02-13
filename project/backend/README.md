# GenFarm Backend API

Complete backend with authentication, database, and ML model integration.

## Features

✅ **User Authentication**
- Signup with email, mobile, password
- Login with JWT tokens
- Password hashing (bcrypt)
- Protected routes

✅ **Database**
- SQLite (default) or PostgreSQL
- User management
- Prediction history storage
- Pest detection records

✅ **ML Model Integration**
- Load pickle (.pkl) files
- Crop recommendation API
- Weather prediction API
- Pest detection API

✅ **User History**
- View past crop predictions
- View weather forecasts
- View pest detections

## Setup

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Create Environment File

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` and set your `SECRET_KEY` (use a random string).

### 3. Create Models Folder

```bash
mkdir models
```

Place your `.pkl` files in `models/`:
- `crop_model.pkl` - Crop recommendation model
- `weather_model.pkl` - Weather prediction model
- `pest_model.pkl` - Pest detection model (optional)

### 4. Run Database Migration

The database will be created automatically on first run.

### 5. Start Server

```bash
uvicorn main:app --reload --port 8000
```

Or:
```bash
python main.py
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### Predictions (requires authentication)
- `POST /api/predict/crop` - Crop recommendation
- `POST /api/predict/weather` - Weather forecast
- `POST /api/predict/pest` - Pest detection (image upload)

### User History (requires authentication)
- `GET /api/user/predictions/crop` - Crop prediction history
- `GET /api/user/predictions/weather` - Weather prediction history
- `GET /api/user/detections/pest` - Pest detection history

### Health Check
- `GET /api/health` - Check API status and models

## API Documentation

Once server is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## Database Schema

### Users Table
- id, name, email, mobile, password_hash, is_active, created_at, updated_at

### Crop Predictions Table
- id, user_id, nitrogen, phosphorus, potassium, temperature, humidity, ph, rainfall, predicted_crop, confidence, created_at

### Weather Predictions Table
- id, user_id, location, forecast, temperature, humidity, rainfall, created_at

### Pest Detections Table
- id, user_id, image_path, detected_pest, confidence, treatment, created_at

## Using Pickle Files

1. Train your ML model in Python
2. Save it as `.pkl`:
   ```python
   import pickle
   with open('models/crop_model.pkl', 'wb') as f:
       pickle.dump(model, f)
   ```
3. Place in `backend/models/` folder
4. Backend will automatically load on startup

## Testing APIs

### Signup
```bash
curl -X POST http://localhost:8000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","mobile":"1234567890","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Crop Prediction (with token)
```bash
curl -X POST http://localhost:8000/api/predict/crop \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"nitrogen":50,"phosphorus":40,"potassium":30,"temperature":25,"humidity":60,"ph":6.5,"rainfall":100}'
```

## Production Notes

1. **Change SECRET_KEY** in `.env` to a secure random string
2. **Use PostgreSQL** instead of SQLite for production
3. **Add rate limiting** to prevent abuse
4. **Enable HTTPS** for secure connections
5. **Add logging** for monitoring
6. **Set up backups** for database
