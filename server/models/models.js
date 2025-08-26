const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  email: { type: DataTypes.STRING, unique: true, allowNull: true }, // Почта не обязательна
  sessionId: { type: DataTypes.STRING, unique: true }, // Уникальный идентификатор сессии
  role: { type: DataTypes.STRING, defaultValue: 'USER' },
}, {
  indexes: [
    {
      unique: true,
      fields: ['sessionId'] // Индекс для быстрого поиска по sessionId
    }
  ]
});

const Account = sequelize.define('Account', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  platform: { type: DataTypes.STRING, allowNull: false, values: ['reddit', 'instagram'] },
  username: { type: DataTypes.STRING, unique: true, allowNull: false },
  followers: { type: DataTypes.INTEGER, defaultValue: 0 },
  posts: { type: DataTypes.INTEGER, defaultValue: 0 },
  age: { type: DataTypes.STRING },
  price: { type: DataTypes.FLOAT },
  isSold: { type: DataTypes.BOOLEAN, defaultValue: false },
  buyerId: { type: DataTypes.INTEGER, allowNull: true } // ID пользователя, который купил аккаунт
});

// Связь для корзины
User.belongsToMany(Account, {
  through: 'CartItems',
  as: 'cart'
});
Account.belongsToMany(User, {
  through: 'CartItems',
  as: 'inCartOf'
});

// Связь для покупок
Account.belongsTo(User, { as: 'buyer', foreignKey: 'buyerId' });
User.hasMany(Account, { as: 'purchases', foreignKey: 'buyerId' });

const CartItems = sequelize.models.CartItems;

module.exports = { User, Account, CartItems, sequelize };