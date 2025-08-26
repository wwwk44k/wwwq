import React, { useContext } from 'react';
import { Context } from '../context';
import { observer } from 'mobx-react-lite';
import { Button, ListGroup } from 'react-bootstrap';

const Cart = observer(() => {
  const { user } = useContext(Context);

  return (
    <div className="cart-container">
      <h2>Ваша корзина</h2>
      {user.user.cart && user.user.cart.length > 0 ? (
        <>
          <ListGroup>
            {user.user.cart.map(item => (
              <ListGroup.Item key={item.id}>
                {item.username} ({item.platform}) - ${item.price}
              </ListGroup.Item>
            ))}
          </ListGroup>
          <Button variant="success" className="mt-3">
            Оформить покупку
          </Button>
        </>
      ) : (
        <p>Корзина пуста</p>
      )}
    </div>
  );
});

export default Cart;