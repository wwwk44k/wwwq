const Router = require('express');
const router = new Router();
const userRouter = require('./userRouter');
const accountRouter = require('./accountRouter');

// Все роуты уже будут иметь req.user благодаря sessionMiddleware
router.use('/user', userRouter);
router.use('/account', accountRouter);

module.exports = router;