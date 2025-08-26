import React, { useContext } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Context } from '../context';
import { observer } from 'mobx-react-lite';
import { useNavigate } from 'react-router-dom';
import { LOGIN_ROUTE, ACCOUNT_ROUTE, CART_ROUTE } from '../utils/consts';

const NavBar = observer(() => {
  const { user } = useContext(Context);
  const navigate = useNavigate();

  const logOut = () => {
    user.setUser({});
    user.setIsAuth(false);
    // УДАЛЕНО: localStorage.removeItem('token'); - не используется в сессиях
    navigate(LOGIN_ROUTE);
  };

  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <Navbar.Brand onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          OFM Accounts
        </Navbar.Brand>
        {user.isAuth ? (
          <Nav className="ml-auto">
            <Button 
              variant="outline-light" 
              onClick={() => navigate(ACCOUNT_ROUTE)}
              className="me-2"
            >
              Аккаунты
            </Button>
            <Button 
              variant="outline-light" 
              onClick={() => navigate(CART_ROUTE)}
              className="me-2"
            >
              Корзина ({user.user.cart ? user.user.cart.length : 0})
            </Button>
            <Button variant="outline-danger" onClick={logOut}>
              Выйти
            </Button>
          </Nav>
        ) : (
          <Nav className="ml-auto">
            <Button variant="outline-light" onClick={() => navigate(LOGIN_ROUTE)}>
              Войти
            </Button>
          </Nav>
        )}
      </Container>
    </Navbar>
  );
});

export default NavBar;