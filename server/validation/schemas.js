const Joi = require('joi');

const accountCreateSchema = Joi.object({
  platform: Joi.string().valid('instagram','reddit').required(),
  username: Joi.string().min(3).required(),
  price: Joi.number().min(0).optional(),
  followers: Joi.number().min(0).optional(),
  posts: Joi.number().min(0).optional(),
  age: Joi.string().optional()
});

const attachEmailSchema = Joi.object({
  email: Joi.string().email().required()
});

module.exports = { accountCreateSchema, attachEmailSchema };