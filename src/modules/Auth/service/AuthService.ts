import { db } from '../../../prisma/db';
import type { LoginSchemas } from '../dto/zAuthSchemas';
import argon2 from 'argon2';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from '../utils/JwtGenerate';

class AuthService {
  public async login(data: LoginSchemas) {
    try {
      const user = await db.orm.public.User.where({
        email: data.email,
      }).first();

      if (!user) {
        return {
          user: null,
          accessToken: null,
          refreshToken: null,
          message: 'Invalid email or password',
          status: 401,
        };
      }

      const passwordIsValid = await argon2.verify(user.password, data.password);

      if (!passwordIsValid) {
        return {
          user: null,
          accessToken: null,
          refreshToken: null,
          message: 'Invalid email or password',
          status: 401,
        };
      }

      const accessToken = await generateAccessToken(user.id);

      const refreshToken = await generateRefreshToken(user.id);

      const userAuthenticated = {
        id: user.id,
        name: user.name,
      };

      return {
        user: userAuthenticated,
        accessToken,
        refreshToken,
        message: 'Login successful',
        status: 200,
      };
    } catch (error) {
      return {
        user: null,
        accessToken: null,
        refreshToken: null,
        message: 'Internal Server Error',
        status: 500,
      };
    }
  }

  public async refreshToken(refreshToken: string) {
    try {
      const payload = await verifyRefreshToken(refreshToken);

      if (!payload.sub) {
        return {
          accessToken: null,
          message: 'Invalid refresh token',
          status: 401,
        };
      }

      const accessToken = await generateAccessToken(payload.sub);

      return {
        accessToken,
        message: 'Access token refreshed successfully',
        status: 200,
      };
    } catch (error) {
      return {
        accessToken: null,
        message: 'Invalid or expired refresh token',
        status: 401,
      };
    }
  }
}

export const authService = new AuthService();
