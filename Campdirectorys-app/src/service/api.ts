import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api', // Sesuai APP_URL Laravel Anda
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Interceptor untuk menyisipkan token otomatis jika user sudah login
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('acc_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('acc_token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/' && window.location.pathname !== '/auth') {
        window.location.replace('/');
      }
    }
    return Promise.reject(error);
  }
);

export default api;