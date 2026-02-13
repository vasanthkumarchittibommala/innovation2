import axios from 'axios';

// Base URL - change to your backend URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  // Login
  login: async (email, password) => {
    const response = await api.post('/api/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  // Signup
  signup: async (userData) => {
    const response = await api.post('/api/auth/signup', {
      name: userData.name,
      email: userData.email,
      mobile: userData.mobile,
      password: userData.password,
    });
    return response.data;
  },

  // Get current user info
  getCurrentUser: async () => {
    const response = await api.get('/api/auth/me');
    return response.data;
  },
};

// ML Model APIs (for pickle files)
export const modelAPI = {
  // Predict crop recommendation
  predictCrop: async (soilData) => {
    const response = await api.post('/api/predict/crop', soilData);
    return response.data;
  },

  // Weather prediction
  predictWeather: async (location) => {
    const response = await api.post('/api/predict/weather', { location });
    return response.data;
  },

  // Pest detection (image upload)
  detectPest: async (imageFile) => {
    const formData = new FormData();
    formData.append('image', imageFile);
    const response = await api.post('/api/predict/pest', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // Market price prediction
  predictPrice: async (crop, location) => {
    const response = await api.post('/api/predict/price', { crop, location });
    return response.data;
  },
};

// User History APIs
export const historyAPI = {
  // Get crop prediction history
  getCropPredictions: async (limit = 10) => {
    const response = await api.get(`/api/user/predictions/crop?limit=${limit}`);
    return response.data;
  },

  // Get weather prediction history
  getWeatherPredictions: async (limit = 10) => {
    const response = await api.get(`/api/user/predictions/weather?limit=${limit}`);
    return response.data;
  },

  // Get pest detection history
  getPestDetections: async (limit = 10) => {
    const response = await api.get(`/api/user/detections/pest?limit=${limit}`);
    return response.data;
  },
};

export default api;
