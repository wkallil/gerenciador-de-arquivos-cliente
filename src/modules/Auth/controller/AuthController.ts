import type { Request, Response } from 'express';
import { authService } from '../service/AuthService';

class AuthController {
  public async login(req: Request, res: Response) {
    const result = await authService.login(req.body);

    return res.status(result.status).json({
      data: {
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
      },
      message: result.message,
    });
  }

  public async refreshToken(req: Request, res: Response) {
    const { refreshToken } = req.body;

    const result = await authService.refreshToken(refreshToken);

    return res.status(result.status).json({
      data: result.accessToken,
      message: result.message,
    });
  }
}

export const authController = new AuthController();
