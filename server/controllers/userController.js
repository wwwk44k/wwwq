const { User, Account } = require('../models/models'); // ✅ Добавьте Account
const ApiError = require('../error/ApiError');
const { Op } = require('sequelize');

class UserController {
    async attachEmail(req, res, next) {
        try {
            const { email } = req.body;
            const userId = req.user.id;

            if (!email) {
                return next(ApiError.badRequest('Email обязателен'));
            }

            // Проверяем, не используется ли email другим пользователем
            const existingUser = await User.findOne({
                where: {
                    email: email,
                    id: { [Op.not]: userId }
                }
            });

            if (existingUser) {
                return next(ApiError.badRequest('Этот email уже используется'));
            }

            // Обновляем email текущего пользователя
            await User.update({ email }, { where: { id: userId } });
            const updatedUser = await User.findByPk(userId);

            return res.json(updatedUser);

        } catch (e) {
            next(ApiError.internal(e.message));
        }
    }

    async getMe(req, res, next) {
        try {
            const user = await User.findByPk(req.user.id, {
                include: [
                    { model: Account, as: 'cart' }, // Корзина
                    { model: Account, as: 'purchases' } // Покупки
                ]
            });
            res.json(user);
        } catch (e) {
            next(ApiError.internal(e.message));
        }
    }
}

module.exports = new UserController();