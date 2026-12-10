import axios from 'axios';

// Debug: point directly to backend to bypass Vite proxy
const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
});

export default api;
