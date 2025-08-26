import React, { useState, useContext } from 'react';
import { Button, Form, Card, Container } from 'react-bootstrap';
import { attachEmail, check } from '../http/userAPI'; // ✅ Правильные импорты
import { useNavigate } from 'react-router-dom';
import { ACCOUNT_ROUTE } from '../utils/consts';
import { Context } from '../index'; // ✅ Context теперь экспортируется из index.js
import { observer } from 'mobx-react-lite';

const AuthForm = observer(() => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();
  const { user } = useContext(Context);

  const submit = async (e) => {
    e.preventDefault();
    try {
      // ✅ Привязываем email вместо логина/регистрации
      await attachEmail(email);
      
      // ✅ Обновляем данные пользователя
      const userData = await check();
      user.setUser(userData);
      user.setIsAuth(true);
      
      navigate(ACCOUNT_ROUTE);
    } catch (e) {
      alert(e.response?.data?.message || 'Ошибка привязки email');
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ height: window.innerHeight - 54 }}>
      <Card style={{ width: 600 }} className="p-5">
        <h2 className="m-auto">Привязка email</h2>
        <Form className="d-flex flex-column" onSubmit={submit}>
          <Form.Control
            className="mt-3"
            placeholder="Введите ваш email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
          />
          <Button type="submit" variant="success" className="mt-3">
            Привязать email
          </Button>
        </Form>
      </Card>
    </Container>
  );
});

export default AuthForm;