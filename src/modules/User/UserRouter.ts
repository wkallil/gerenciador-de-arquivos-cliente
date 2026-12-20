import { Router } from 'express';
import { userController } from './controller/UserController';
import { validate } from '../Middleware/ValidateZodMiddleware';
import {
  createUserSchema,
  getUserByIdSchema,
  updateUserSchema,
} from './dto/zUserSchemas';
import { authMiddleware } from '../Middleware/AuthMiddleware';
import { isOwnerMiddleware } from '../Middleware/isOwnerMiddleware';

const router: Router = Router();
const baseUrl = '/user';

router.post(`${baseUrl}`, validate(createUserSchema), userController.create);
router.get(
  `${baseUrl}/:id`,
  validate(getUserByIdSchema),
  authMiddleware,
  isOwnerMiddleware,
  userController.getById,
);
router.patch(
  `${baseUrl}/:id`,
  validate(updateUserSchema),
  authMiddleware,
  isOwnerMiddleware,
  userController.update,
);
router.delete(
  `${baseUrl}/:id`,
  validate(getUserByIdSchema),
  authMiddleware,
  isOwnerMiddleware,
  userController.delete,
);

export const userRouter = router;
