const Router = require('express');
const router = new Router();
const userController = require('../controllers/userController');
const validate = require('../middleware/validate');
const { attachEmailSchema } = require('../validation/schemas');

router.post('/email', validate(attachEmailSchema), userController.attachEmail); // Привязка email
router.get('/me', userController.getMe); // Получение данных пользователя

module.exports = router;