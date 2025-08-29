const ApiError = require('../error/ApiError');

module.exports = function (err, req, res, next) {
    console.error('API Error:', err.status, err.message, err.stack);
    
    if (err instanceof ApiError) {
        return res.status(err.status).json({ message: err.message });
    }
    
    return res.status(err.status || 500).json({ message: err.message || 'Internal error' });
};