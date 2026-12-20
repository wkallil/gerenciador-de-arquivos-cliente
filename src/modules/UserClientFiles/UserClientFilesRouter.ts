import { authMiddleware } from '../Middleware/AuthMiddleware';
import { validate } from '../Middleware/ValidateZodMiddleware';
import { Router } from 'express';
import {
  createUserClientFilesSchema,
  getUserByIdSClientfilesSchema,
  updateUserClientFilesSchema,
} from './dto/zUserClientFilesSchemas';
import { userClientFilesController } from './constroller/UserClientFilesController';
import { uploadUserClientFile } from '../Middleware/MulterUserClientFilesMiddleware';

const router: Router = Router();
const baseUrl = '/clientFiles';

router.post(
  `${baseUrl}/:clientId/files`,
  uploadUserClientFile.single('file'),
  validate(createUserClientFilesSchema),
  authMiddleware,
  userClientFilesController.create,
);
router.get(
  `${baseUrl}/:clientId`,
  authMiddleware,
  userClientFilesController.getAll,
);
router.get(
  `${baseUrl}/:clientId/files/:fileId`,
  validate(getUserByIdSClientfilesSchema),
  authMiddleware,
  userClientFilesController.getById,
);
router.patch(
  `${baseUrl}/:clientId/files/:fileId`,
  uploadUserClientFile.single('file'),
  validate(updateUserClientFilesSchema),
  authMiddleware,
  userClientFilesController.update,
);
router.delete(
  `${baseUrl}/:clientId/files/:fileId`,
  validate(getUserByIdSClientfilesSchema),
  authMiddleware,
  userClientFilesController.delete,
);

export const userClientFilesRouter = router;
