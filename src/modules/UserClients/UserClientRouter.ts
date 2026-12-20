import { authMiddleware } from '../Middleware/AuthMiddleware';
import { validate } from '../Middleware/ValidateZodMiddleware';
import { Router } from 'express';
import { userClientController } from './controller/UserClientController';
import {
  createUserClientSchema,
  getUserByIdSClientchema,
  updateUserClientSchema,
} from './dto/zUserClientSchemas';

const router: Router = Router();
const baseUrl = '/client';

router.post(
  `${baseUrl}`,
  validate(createUserClientSchema),
  authMiddleware,
  userClientController.create,
);
router.get(`${baseUrl}`, authMiddleware, userClientController.getAll);
router.get(
  `${baseUrl}/:id`,
  validate(getUserByIdSClientchema),
  authMiddleware,
  userClientController.getById,
);
router.patch(
  `${baseUrl}/:id`,
  validate(updateUserClientSchema),
  authMiddleware,
  userClientController.update,
);
router.delete(
  `${baseUrl}/:id`,
  validate(getUserByIdSClientchema),
  authMiddleware,
  userClientController.delete,
);

export const userClientRouter = router;
