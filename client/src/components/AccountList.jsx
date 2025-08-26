import { observer } from "mobx-react-lite";
import { Context } from "../index";
import { useContext } from "react";
import { toast } from 'react-toastify';
import { addToCart } from "../http/accountAPI";

const AccountList = observer(() => {
  const { account, user } = useContext(Context);

  const handleAddToCart = async (accountId) => {
    try {
      await addToCart(accountId);
      toast.success('Аккаунт добавлен в корзину');
      
      // Обновляем данные пользователя чтобы получить обновленную корзину
      user.checkAuth();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Ошибка добавления в корзину');
    }
  };

  return (
    <div className="account-list">
      {account.accounts.map(a => (
        <div key={a.id} className="account-card">
          <h3>{a.username}</h3>
          <p>Platform: {a.platform}</p>
          <p>Followers: {a.followers}</p>
          <p>Price: ${a.price}</p>
          <button 
            onClick={() => handleAddToCart(a.id)}
            disabled={a.isSold}
          >
            {a.isSold ? 'Sold' : `Add to cart`}
          </button>
        </div>
      ))}
    </div>
  );
});

export default AccountList;