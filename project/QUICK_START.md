# Quick Start - Backend Connection

## Step 1: Install Frontend Dependencies

```bash
cd project
npm install axios
```

## Step 2: Set Up Backend (Python)

### Install Python dependencies:
```bash
cd backend
pip install -r requirements.txt
```

### Create models folder:
```bash
mkdir models
```

### Place your .pkl files in `backend/models/`:
- `crop_model.pkl` - Crop recommendation model
- `weather_model.pkl` - Weather prediction model
- `pest_model.pkl` - Pest detection model (optional)

## Step 3: Start Backend Server

```bash
cd backend
uvicorn main:app --reload --port 8000
```

Backend will run at: `http://localhost:8000`

## Step 4: Start Frontend

```bash
cd project
npm run dev
```

Frontend will run at: `http://localhost:5173` (or 5174/5175)

## Step 5: Test Connection

1. Open browser: `http://localhost:5173`
2. Click "Login" or "Sign up"
3. Fill form and submit
4. Check browser console for API calls

## API Endpoints Available

- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User signup
- `POST /api/predict/crop` - Crop recommendation (needs crop_model.pkl)
- `POST /api/predict/weather` - Weather forecast (needs weather_model.pkl)
- `POST /api/predict/pest` - Pest detection (image upload)
- `GET /api/health` - Check if models are loaded

## Troubleshooting

**Backend not connecting?**
- Check backend is running: `http://localhost:8000/api/health`
- Check CORS origins in `backend/main.py` match your frontend URL

**Models not loading?**
- Place .pkl files in `backend/models/` folder
- Check console for error messages
- Visit `/api/health` to see which models are loaded

**Frontend errors?**
- Check `.env` file has `VITE_API_URL=http://localhost:8000`
- Check browser console for API errors
