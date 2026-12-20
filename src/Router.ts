import { authRouter } from './modules/Auth/AuthRouter';
import { resetPasswordRouter } from './modules/ResetPassword/ResetPasswordRouter';
import { userRouter } from './modules/User/UserRouter';
import { userClientFilesRouter } from './modules/UserClientFiles/UserClientFilesRouter';
import { userClientRouter } from './modules/UserClients/UserClientRouter';

export const router = [
  userRouter,
  authRouter,
  resetPasswordRouter,
  userClientRouter,
  userClientFilesRouter,
];
