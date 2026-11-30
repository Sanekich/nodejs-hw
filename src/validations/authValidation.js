import Joi from 'joi';

const email = Joi.string().email().required();

export const registerUserSchema = Joi.object({
  email,
  password: Joi.string().min(8).required(),
});

export const loginUserSchema = Joi.object({
  email,
  password: Joi.string().required(),
});
