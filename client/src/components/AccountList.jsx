import { observer } from "mobx-react-lite";
import { Context } from "../context";
import { useContext } from "react";
import { addToCart } from "../http/accountAPI";

// Simple fallback notifications without react-toastify to avoid extra deps
const notifySuccess = (msg) => alert(msg);
const notifyError = (msg) => alert(msg);

const AccountList = observer(() => {
  const { account, user } = useContext(Context);

  const handleAddToCart = async (accountId) => {
    try {
      await addToCart(accountId);
      notifySuccess('Аккаунт добавлен в корзину');
      
      // Обновляем данные пользователя чтобы получить обновленную корзину
      user.checkAuth();
    } catch (e) {
      notifyError(e.response?.data?.message || 'Ошибка добавления в корзину');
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