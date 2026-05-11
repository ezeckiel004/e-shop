import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.taswikmanager.com/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Interceptor for authentication
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('taswik-admin-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
