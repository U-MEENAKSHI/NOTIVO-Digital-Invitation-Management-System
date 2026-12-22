import axios from 'axios';

const FALLBACK_API_URL = import.meta.env.DEV
  ? 'http://127.0.0.1:5001/api'
  : 'https://notivo-hod-backend.onrender.com/api';
const rawApiUrl = import.meta.env.VITE_API_URL || FALLBACK_API_URL;

const api = axios.create({
  baseURL: rawApiUrl.endsWith('/api')
    ? rawApiUrl
    : `${rawApiUrl.replace(/\/$/, '')}/api`,
});

// Add a request interceptor to inject the token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('hod_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
