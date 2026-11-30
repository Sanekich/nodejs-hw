import { Router } from 'express';
import { celebrate } from 'celebrate';
import {
  loginUser,
  logoutUser,
  refreshUserSession,
  registerUser,
} from '../controllers/authController.js';
import { ctrlWrapper } from '../middleware/ctrlWrapper.js';
import { loginUserSchema, registerUserSchema } from '../validations/authValidation.js';

const authRouter = Router();

authRouter.post(
  '/auth/register',
  celebrate({ body: registerUserSchema }),
  ctrlWrapper(registerUser),
);
authRouter.post('/auth/login', celebrate({ body: loginUserSchema }), ctrlWrapper(loginUser));
authRouter.post('/auth/refresh', ctrlWrapper(refreshUserSession));
authRouter.post('/auth/logout', ctrlWrapper(logoutUser));

export default authRouter;
