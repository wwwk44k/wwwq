import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import UserStore from "./store/UserStore";
import AccountStore from "./store/AccountStore";

// ✅ Создаем и экспортируем Context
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