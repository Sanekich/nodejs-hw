import { Router } from 'express';
import { celebrate } from 'celebrate';
import {
  loginUser,
  logoutUser,
  requestResetEmail,
  refreshUserSession,
  registerUser,
  resetPassword,
} from '../controllers/authController.js';
import { ctrlWrapper } from '../middleware/ctrlWrapper.js';
import {
  loginUserSchema,
  requestResetEmailSchema,
  registerUserSchema,
  resetPasswordSchema,
} from '../validations/authValidation.js';

const authRouter = Router();

authRouter.post(
  '/auth/register',
  celebrate({ body: registerUserSchema }),
  ctrlWrapper(registerUser),
);
authRouter.post('/auth/login', celebrate({ body: loginUserSchema }), ctrlWrapper(loginUser));
authRouter.post('/auth/refresh', ctrlWrapper(refreshUserSession));
authRouter.post('/auth/logout', ctrlWrapper(logoutUser));
authRouter.post(
  '/auth/request-reset-email',
  celebrate({ body: requestResetEmailSchema }),
  ctrlWrapper(requestResetEmail),
);
authRouter.post(
  '/auth/reset-password',
  celebrate({ body: resetPasswordSchema }),
  ctrlWrapper(resetPassword),
);

export default authRouter;
