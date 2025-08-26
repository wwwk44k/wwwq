const Router = require('express');
const router = new Router();
const userController = require('../controllers/userController');

router.post('/email', userController.attachEmail); // Привязка email
router.get('/me', userController.getMe); // Получение данных пользователя

module.exports = router;