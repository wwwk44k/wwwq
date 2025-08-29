require('dotenv').config();
const sequelize = require('./db');
const { Account } = require('./models/models');

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    const count = await Account.count();
    if (count === 0) {
      await Account.bulkCreate([
        { platform: 'instagram', username: 'protabes', price: 25, followers: 1200, posts: 10, age: '6m' },
        { platform: 'instagram', username: 'zalupelli', price: 40, followers: 3500, posts: 22, age: '1y' },
        { platform: 'reddit', username: 'parashich', price: 15, followers: 300, posts: 50, age: '3y' },
        { platform: 'reddit', username: 'kalkalich', price: 20, followers: 800, posts: 120, age: '2y' },
        { platform: 'instagram', username: 'klizma', price: 60, followers: 9000, posts: 80, age: '2y' },
        { platform: 'reddit', username: 'pedro', price: 35, followers: 2200, posts: 300, age: '4y' }
      ]);
      console.log('Seed: demo accounts created.');
    } else {
      console.log(`Seed: accounts already exist (${count}).`);
    }
  } catch (e) {
    console.error('Seed error:', e);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
})();