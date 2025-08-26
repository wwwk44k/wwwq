const { Account, User, CartItems } = require('../models/models');
const ApiError = require('../error/ApiError');
const { Op } = require('sequelize');
const CartItems = sequelize.models.CartItems;

class AccountController {
    // create и getAll остаются без изменений
    async create(req, res, next) {
        try {
            const { platform, username, price, followers, posts, age } = req.body;
            
            if (!platform || !username) {
                return next(ApiError.badRequest('Platform and username are required'));
            }

            const account = await Account.create({ 
                platform,
                username,
                price: price || 0,
                followers: followers || 0,
                posts: posts || 0,
                age: age || 'N/A',
                isSold: false
            });

            return res.json(account);

        } catch (e) {
            next(ApiError.badRequest(e.message));
        }
    }

    async getAll(req, res, next) {
        try {
            let { platform, minKarma, maxPrice, limit, page } = req.query;
            page = page || 1;
            limit = limit || 10;
            let offset = page * limit - limit;

            let whereClause = { isSold: false };

            if (platform && platform !== 'all') {
                whereClause.platform = platform;
            }
            if (minKarma) {
                whereClause.followers = { [Op.gte]: +minKarma };
            }
            if (maxPrice) {
                whereClause.price = { [Op.lte]: +maxPrice };
            }

            const accounts = await Account.findAndCountAll({
                where: whereClause,
                limit,
                offset
            });
            return res.json(accounts);

        } catch (e) {
            next(ApiError.internal(e.message));
        }
    }

    async addToCart(req, res, next) {
        try {
            const { id } = req.params;
            const userId = req.user.id;
            const account = await Account.findByPk(id);

            if (!account) {
                return next(ApiError.badRequest('Аккаунт не найден'));
            }

            if (account.isSold) {
                return next(ApiError.badRequest('Этот аккаунт уже продан'));
            }

            const existingCartItem = await CartItems.findOne({
                where: { UserId: userId, AccountId: id }
            });

            if (existingCartItem) {
                return next(ApiError.badRequest('Аккаунт уже в корзине'));
            }

            await CartItems.create({ UserId: userId, AccountId: id });

            return res.json({
                success: true,
                message: 'Добавлено в корзину',
                accountId: account.id
            });

        } catch (e) {
            next(ApiError.badRequest(e.message));
        }
    }

    async buy(req, res, next) {
        try {
            const { id } = req.params;
            const userId = req.user.id;

            const account = await Account.findByPk(id);

            if (!account) {
                return next(ApiError.badRequest('Аккаунт не найден'));
            }

            if (account.isSold) {
                return next(ApiError.badRequest('Этот аккаунт уже продан'));
            }

            // Помечаем аккаунт как проданный и запоминаем покупателя
            account.isSold = true;
            account.buyerId = userId; // ✅ Привязываем к покупателю
            await account.save();

            // Удаляем из корзины всех пользователей
            await CartItems.destroy({ where: { AccountId: id } });

            // TODO: Интеграция с платежной системой
            // TODO: Отправка данных на почту (если email привязан)

            return res.json({
                success: true,
                message: 'Аккаунт успешно куплен',
                account: account
            });

        } catch (e) {
            next(ApiError.badRequest(e.message));
        }
    }
}

module.exports = new AccountController();