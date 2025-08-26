import axios from 'axios';

// Базовый URL
const $host = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
})

// Для запросов с куками (сессией) ДОБАВЬТЕ ЭТУ НАСТРОЙКУ:
const $authHost = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
    withCredentials: true, // ✅ ЭТО КРИТИЧЕСКИ ВАЖНО!
})

export { $host, $authHost }