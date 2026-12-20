import { authController } from './controller/AuthController';

import { validate } from '../Middleware/ValidateZodMiddleware';
import { loginSchemas, tokenSchemas } from './dto/zAuthSchemas';
import { Router } from 'express';

const router: Router = Router();
const baseUrl = '/auth';

router.post(`${baseUrl}/login`, validate(loginSchemas), authController.login);
router.post(
  `${baseUrl}/refresh`,
  validate(tokenSchemas),
  authController.refreshToken,
);

export const authRouter = router;
