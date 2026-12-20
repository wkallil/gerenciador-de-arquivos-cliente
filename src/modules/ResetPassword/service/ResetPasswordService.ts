import { db } from '../../../prisma/db';
import argon2 from 'argon2';
import { sendResetPasswordEmail } from '../utils/ResendUtils';

class ResetPasswordService {
  public async createCodeByEmail(email: string) {
    try {
      const user = await db.orm.public.User.select('id')
        .where({ email: email })
        .first();

      if (!user) {
        return {
          message: 'User not found',
          status: 404,
        };
      }

      const userReset = await db.orm.public.ResetPasswordSecret.where({
        userId: user.id,
      }).first();

      if (userReset) {
        return {
          secret: userReset.secret,
          status: 200,
        };
      }

      const code = Math.floor(100000 + Math.random() * 900000);

      sendResetPasswordEmail.sendEmail(email, code);

      const resetPasswordSecret =
        await db.orm.public.ResetPasswordSecret.create({
          userId: user.id,
          secret: code,
        });

      return {
        code: resetPasswordSecret.secret,
        status: 201,
      };
    } catch (error) {
      throw error;
    }
  }

  public async newPasswordValidation(code: number, newPassword: string) {
    const user = await db.orm.public.ResetPasswordSecret.where({
      secret: code,
    }).first();

    if (!user) {
      return {
        message: 'User or code not found',
        status: 404,
      };
    }

    const passwordHash = await argon2.hash(newPassword);

    const newPasswordUser = await db.orm.public.User.where({
      id: user.userId,
    }).update({
      password: passwordHash,
    });

    await db.orm.public.ResetPasswordSecret.where({
      id: user.id,
    }).delete();

    return {
      name: newPasswordUser?.name,
      message: 'Password updated',
      status: 200,
    };
  }
}

export const resetPasswordService = new ResetPasswordService();
