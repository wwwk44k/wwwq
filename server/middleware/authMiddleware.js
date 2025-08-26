// Теперь это просто проверка, что пользователь есть в запросе
module.exports = function (req, res, next) {
    if (!req.user) {
        return res.status(500).json({ message: 'Ошибка сессии' });
    }
    next();
};