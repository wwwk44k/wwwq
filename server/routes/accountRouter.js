const Router = require('express');
const router = new Router();
const accountController = require('../controllers/accountController');
const authMiddleware = require('../middleware/authMiddleware');
const checkRoleMiddleware = require('../middleware/checkRoleMiddleware');
const validate = require('../middleware/validate'); // ✅ Добавить
const { accountCreateSchema } = require('../validation/schemas'); // ✅ Добавить

// Убедитесь, что accountController.create существует
console.log('Create method exists:', typeof accountController.create === 'function');

router.post('/', 
  authMiddleware, 
  checkRoleMiddleware('ADMIN'), 
  validate(accountCreateSchema), // ✅ Добавить валидацию
  accountController.create
);

router.get('/', accountController.getAll);
router.post('/:id/add-to-cart', authMiddleware, accountController.addToCart);
router.post('/:id/buy', authMiddleware, accountController.buy);

module.exports = router;