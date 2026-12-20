import type { Request, Response } from 'express';
import { userService } from '../service/UserService';

class UserController {
  public async create(req: Request, res: Response) {
    const userCreated = await userService.create(req.body);

    return res
      .status(userCreated.status)
      .json({ user: userCreated.userCreated, message: userCreated.message });
  }

  public async update(req: Request, res: Response) {
    const user = await userService.update(req.body);

    return res
      .status(user.status)
      .json({ user: user.userUpdated, message: user.message });
  }

  public async getById(req: Request, res: Response) {
    const user = await userService.getById(req.body);

    return res
      .status(user.status)
      .json({ user: user.user, message: user.message });
  }

  public async delete(req: Request, res: Response) {
    const userDeleted = await userService.delete(req.body);

    return res
      .status(userDeleted.status)
      .json({ message: userDeleted.message });
  }
}

export const userController = new UserController();
