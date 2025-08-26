import axios from 'axios';
export const Context = React.createContext(null);

ReactDOM.render(
  <Context.Provider value={{
    user: new UserStore(),
    account: new AccountStore()
  }}>
    <App />
  </Context.Provider>,
  document.getElementById('root')
);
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