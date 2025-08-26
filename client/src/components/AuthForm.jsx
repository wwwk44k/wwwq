import React, { useState } from 'react';
import { Button, Form, Card, Container } from 'react-bootstrap';
import { login, registration } from '../http/userAPI';
import { useNavigate } from 'react-router-dom';
import { LOGIN_ROUTE, ACCOUNT_ROUTE } from '../utils/consts';

const AuthForm = observer(() => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const { user } = useContext(Context);

  const submit = async (e) => {
    e.preventDefault();
    try {
      let data;
      if (isLogin) {
        data = await login(email, password);
      } else {
        data = await registration(email, password);
      }
      user.setUser(data);
      user.setIsAuth(true);
      navigate(ACCOUNT_ROUTE);
    } catch (e) {
      alert(e.response.data.message);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ height: window.innerHeight - 54 }}>
      <Card style={{ width: 600 }} className="p-5">
        <h2 className="m-auto">{isLogin ? 'Авторизация' : 'Регистрация'}</h2>
        <Form className="d-flex flex-column" onSubmit={submit}>
          <Form.Control
            className="mt-3"
            placeholder="Введите email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Form.Control
            className="mt-3"
            placeholder="Введите пароль..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
          />
          <div className="d-flex justify-content-between mt-3">
            <Button
              variant="outline-primary"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}
            </Button>
            <Button type="submit" variant="success">
              {isLogin ? 'Войти' : 'Зарегистрироваться'}
            </Button>
          </div>
        </Form>
      </Card>
    </Container>
  );
});

export default AuthForm;