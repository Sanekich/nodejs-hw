import { Router } from 'express';
import { updateUserAvatar } from '../controllers/userController.js';
import { authenticate } from '../middleware/authenticate.js';
import { ctrlWrapper } from '../middleware/ctrlWrapper.js';
import { upload } from '../middleware/multer.js';

const userRouter = Router();

userRouter.patch(
  '/users/me/avatar',
  authenticate,
  upload.single('avatar'),
  ctrlWrapper(updateUserAvatar),
);

export default userRouter;
