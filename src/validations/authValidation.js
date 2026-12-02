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

export const requestResetEmailSchema = Joi.object({
  email,
});

export const resetPasswordSchema = Joi.object({
  token: Joi.string().required(),
  password: Joi.string().min(8).required(),
});
