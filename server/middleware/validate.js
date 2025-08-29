const ApiError = require('../error/ApiError');

module.exports = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: true, stripUnknown: true });
  if (error) return next(ApiError.badRequest(error.details[0].message));
  req.body = value;
  next();
};