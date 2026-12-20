import type { Request, Response } from 'express';
import { resetPasswordService } from '../service/ResetPasswordService';

class ResetPasswordController {
  public async createCode(req: Request, res: Response) {
    const { email } = req.body;
    const result = await resetPasswordService.createCodeByEmail(email);

    return res.status(result.status).json({
      result,
    });
  }

  public async newPasswordValidation(req: Request, res: Response) {
    const { code, newPassword } = req.body;

    const result = await resetPasswordService.newPasswordValidation(
      code,
      newPassword,
    );

    return res.status(result.status).json({
      user: result.name,
      message: result.message,
    });
  }
}

export const resetPasswordController = new ResetPasswordController();
