import AccountPage from './pages/AccountPage';
import CartPage from './pages/CartPage';
import AuthPage from './pages/AuthPage';
import MainPage from './pages/MainPage';
import { ACCOUNT_ROUTE, CART_ROUTE, LOGIN_ROUTE } from './utils/consts';

export const authRoutes = [
  { path: ACCOUNT_ROUTE, Component: AccountPage },
  { path: CART_ROUTE, Component: CartPage }
];

export const publicRoutes = [
  { path: '/', Component: MainPage },
  { path: LOGIN_ROUTE, Component: AuthPage }
];