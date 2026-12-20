import { Router } from 'express';
import { validate } from '../Middleware/ValidateZodMiddleware';
import {
  resetCodeAndNewPasswordSchemas,
  resetEmailSchemas,
} from './dto/zResetPasswordSchemas';
import { resetPasswordController } from './controller/ResetPasswordController';

const router: Router = Router();
const baseUrl = '/reset-password';

router.post(
  `${baseUrl}/create-reset-code`,
  validate(resetEmailSchemas),
  resetPasswordController.createCode,
);

router.patch(
  `${baseUrl}/new-password-validation`,
  validate(resetCodeAndNewPasswordSchemas),
  resetPasswordController.newPasswordValidation,
);

export const resetPasswordRouter = router;
