import React from 'react';
import { Button, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { ACCOUNT_ROUTE } from '../utils/consts';

const MainPage = () => {
  const navigate = useNavigate();

  return (
    <Container className="d-flex flex-column align-items-center justify-content-center" style={{ height: window.innerHeight - 54 }}>
      <h1>Добро пожаловать в OFM Accounts</h1>
      <p className="mt-3">Покупка премиальных аккаунтов Reddit и Instagram</p>
      <Button 
        variant="primary" 
        size="lg" 
        className="mt-4"
        onClick={() => navigate(ACCOUNT_ROUTE)}
      >
        Перейти к каталогу
      </Button>
    </Container>
  );
};

export default MainPage;