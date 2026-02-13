# Complete Backend Setup Guide

## ✅ What's Been Created

### Backend Files
- `backend/main.py` - Main FastAPI application with all endpoints
- `backend/database.py` - Database models and setup (SQLAlchemy)
- `backend/auth.py` - Authentication utilities (JWT, password hashing)
- `backend/requirements.txt` - Python dependencies
- `backend/.env.example` - Environment variables template

### Frontend Files (Already Updated)
- `src/services/api.js` - API service with all endpoints
- `src/pages/Login.jsx` - Connected to backend
- `src/pages/Signup.jsx` - Connected to backend

---

## 🚀 Quick Start

### Step 1: Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

**If you get errors:**
- Windows: `python -m pip install -r requirements.txt`
- Linux/Mac: `pip3 install -r requirements.txt`

### Step 2: Set Up Environment

```bash
cd backend
copy .env.example .env  # Windows
# OR
cp .env.example .env    # Linux/Mac
```

Edit `.env` and change `SECRET_KEY` to a random string (e.g., use an online generator).

### Step 3: Create Models Folder

```bash
cd backend
mkdir models
```

Place your `.pkl` files here:
- `crop_model.pkl`
- `weather_model.pkl`
- `pest_model.pkl` (optional)

### Step 4: Start Backend Server

```bash
cd backend
uvicorn main:app --reload --port 8000
```

You should see:
```
✅ Crop model loaded successfully (if file exists)
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Step 5: Test Backend

Open browser: http://localhost:8000/docs

You'll see Swagger UI with all API endpoints.

### Step 6: Start Frontend

```bash
cd project
npm run dev
```

Frontend will connect to backend automatically!

---

## 📋 API Endpoints Summary

### Public Endpoints
- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/health` - Check status

### Protected Endpoints (Need JWT Token)
- `GET /api/auth/me` - Get current user
- `POST /api/predict/crop` - Crop recommendation
- `POST /api/predict/weather` - Weather forecast
- `POST /api/predict/pest` - Pest detection
- `GET /api/user/predictions/crop` - Crop history
- `GET /api/user/predictions/weather` - Weather history
- `GET /api/user/detections/pest` - Pest history

---

## 🔐 Authentication Flow

1. **User signs up** → Password is hashed → User saved to database
2. **User logs in** → Password verified → JWT token returned
3. **Frontend stores token** → Sends in `Authorization: Bearer TOKEN` header
4. **Backend validates token** → Returns user data or prediction

---

## 💾 Database

**Default:** SQLite (`genfarm.db` file created automatically)

**Tables Created:**
- `users` - User accounts
- `crop_predictions` - Crop prediction history
- `weather_predictions` - Weather forecast history
- `pest_detections` - Pest detection history

**To use PostgreSQL:**
1. Install PostgreSQL
2. Change `DATABASE_URL` in `.env`:
   ```
   DATABASE_URL=postgresql://user:password@localhost/genfarm
   ```

---

## 🧪 Testing

### Test Signup
```bash
curl -X POST http://localhost:8000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"mobile\":\"1234567890\",\"password\":\"test123\"}"
```

### Test Login
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"test123\"}"
```

Copy the `access_token` from response.

### Test Protected Endpoint
```bash
curl -X GET http://localhost:8000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🐛 Troubleshooting

**Backend won't start?**
- Check Python version: `python --version` (need 3.8+)
- Install dependencies: `pip install -r requirements.txt`
- Check port 8000 is not in use

**Database errors?**
- Delete `genfarm.db` and restart (will recreate)
- Check `DATABASE_URL` in `.env`

**Models not loading?**
- Check `models/` folder exists
- Check `.pkl` file names match exactly
- Check file permissions

**Frontend can't connect?**
- Check backend is running on port 8000
- Check CORS origins in `backend/main.py`
- Check `.env` has `VITE_API_URL=http://localhost:8000`

**Authentication errors?**
- Check token is being sent in headers
- Check token hasn't expired (30 days default)
- Try logging in again to get new token

---

## 📝 Next Steps

1. ✅ Backend is ready - start it!
2. ✅ Frontend is connected - test login/signup!
3. Add your `.pkl` files to `backend/models/`
4. Customize API endpoints as needed
5. Add more features (email verification, password reset, etc.)

---

## 📚 Documentation

- **Backend README**: `backend/README.md`
- **API Docs**: http://localhost:8000/docs (when server running)
- **Quick Start**: `QUICK_START.md`
