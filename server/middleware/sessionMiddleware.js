const { User } = require('../models/models');
const { v4: uuidv4 } = require('uuid');
const isProd = process.env.NODE_ENV === 'production';

const sessionMiddleware = async (req, res, next) => {
    try {
        let sessionId = req.cookies?.sessionId;

        // Если у пользователя нет куки, создаем новую сессию
        if (!sessionId) {
            sessionId = uuidv4();
            const newUser = await User.create({ sessionId });
            
            // Устанавливаем куку в ответ
            res.cookie('sessionId', sessionId, {
                maxAge: 1000 * 60 * 60 * 24 * 30,
                httpOnly: true,
                sameSite: isProd ? 'none' : 'lax',
                secure: isProd
            });
            
            req.user = newUser;
            return next();
        }

        // Ищем пользователя по sessionId из куки
        const user = await User.findOne({ where: { sessionId } });
        
        if (user) {
            req.user = user;
            return next();
        }

        // Если пользователь не найден (кука устарела или подделана), создаем новую
        const newSessionId = uuidv4();
        const newUser = await User.create({ sessionId: newSessionId });
        
        res.cookie('sessionId', newSessionId, {
            maxAge: 1000 * 60 * 60 * 24 * 30,
            httpOnly: true,
            sameSite: isProd ? 'none' : 'lax',
            secure: isProd
        });
        
        req.user = newUser;
        next();

    } catch (e) {
        console.error('Session Middleware Error:', e);
        next(); // Пропускаем запрос дальше
    }
};

module.exports = sessionMiddleware;