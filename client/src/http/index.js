import axios from 'axios';

const $host = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  withCredentials: true // ✅ Для кук и сессий
});

const $authHost = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  withCredentials: true // ✅ Для кук и сессий
});

export { $host, $authHost };