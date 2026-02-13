# Backend Setup Guide - Connecting Frontend to Backend APIs

## Overview
This guide shows how to connect your React frontend to a Python backend API that works with pickle (.pkl) files (ML models, data files, etc.).

---

## Part 1: Frontend Setup (React)

### Step 1: Install Axios (for API calls)
```bash
cd project
npm install axios
```

### Step 2: Create API Service File
Create `src/services/api.js` to handle all API calls.

### Step 3: Update Login & Signup Forms
Connect forms to backend endpoints.

---

## Part 2: Backend Setup (Python)

### Option A: Flask (Simple)
```bash
pip install flask flask-cors
```

### Option B: FastAPI (Recommended - Modern & Fast)
```bash
pip install fastapi uvicorn python-multipart
```

---

## Part 3: Pickle Files (.pkl)

Pickle files are Python serialized objects. Common uses:
- **ML Models** (scikit-learn, TensorFlow models)
- **Preprocessed data** (encoders, scalers, feature transformers)
- **Configuration** (dictionaries, lists)

**Example:** Load a pickle file in Python:
```python
import pickle

# Load model
with open('model.pkl', 'rb') as f:
    model = pickle.load(f)

# Use model
prediction = model.predict(data)
```

---

## Next Steps
1. Choose backend framework (Flask or FastAPI)
2. Set up API endpoints
3. Connect frontend forms to backend
4. Handle pickle file loading/prediction

See `BACKEND_EXAMPLES.md` for complete code examples.
