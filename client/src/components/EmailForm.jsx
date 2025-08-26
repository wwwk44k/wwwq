import React, { useState } from 'react';
import { Button, Form, Card, Container, Alert } from 'react-bootstrap';
import { attachEmail } from '../http/userAPI';

const EmailForm = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        try {
            await attachEmail(email);
            setMessage('Email успешно привязан!');
            setEmail('');
        } catch (e) {
            setMessage(e.response?.data?.message || 'Ошибка привязки email');
        }
    };

    return (
        <Container className="mt-4">
            <Card className="p-3">
                <h4>Привяжите email для получения купленных аккаунтов</h4>
                {message && <Alert variant="info">{message}</Alert>}
                <Form className="d-flex mt-2" onSubmit={submit}>
                    <Form.Control
                        type="email"
                        placeholder="Введите ваш email..."
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <Button type="submit" variant="primary" className="ms-2">
                        Сохранить
                    </Button>
                </Form>
            </Card>
        </Container>
    );
};

export default EmailForm;