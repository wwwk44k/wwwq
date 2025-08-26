import axios from 'axios';

const $host = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  withCredentials: true // ✅ ОБЯЗАТЕЛЬНО для кук!
});

const $authHost = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  withCredentials: true // ✅ ОБЯЗАТЕЛЬНО для кук!
});

// Для сессий не нужен interceptor, куки передаются автоматически

export { $host, $authHost };