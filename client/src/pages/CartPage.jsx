import React, { useContext, useEffect, useState } from 'react';
import { Context } from '../context';
import { Button, Container, Card } from 'react-bootstrap';
import { buyAccount } from '../http/accountAPI';
import { getMe } from '../http/userAPI';

const CartPage = () => {
  const { user, account } = useContext(Context);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    try {
      const me = await getMe();
      user.setUser(me);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const handleBuy = async (id) => {
    try {
      await buyAccount(id);
      await refreshUser();
      await account.loadAccounts('instagram');
      await account.loadAccounts('reddit');
      alert('Покупка успешно выполнена');
    } catch (e) {
      alert(e.response?.data?.message || 'Ошибка покупки');
    }
  };

  if (loading) return <div className="container mt-4">Загрузка...</div>;

  const items = user.user?.cart || [];

  return (
    <Container className="mt-4">
      <h2>Корзина</h2>
      {items.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        items.map(a => (
          <Card key={a.id} className="p-3 mb-3">
            <h5>{a.username} ({a.platform})</h5>
            <div>Followers: {a.followers} | Posts: {a.posts} | Price: ${a.price}</div>
            <div className="mt-2">
              <Button onClick={() => handleBuy(a.id)} disabled={a.isSold}>Купить</Button>
            </div>
          </Card>
        ))
      )}
    </Container>
  );
};

export default CartPage;