import React from 'react';
import EmailForm from '../components/EmailForm';

const AuthPage = () => {
  return (
    <div className="container mt-4">
      <h1>Привязка email</h1>
      <EmailForm />
    </div>
  );
};

export default AuthPage;