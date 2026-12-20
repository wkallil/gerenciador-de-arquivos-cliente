import type { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../Auth/utils/JwtGenerate';

export async function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({
        message: 'Authorization token is required',
      });
    }

    const [scheme, token] = authorization.split(' ');

    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({
        message: 'Invalid authorization format',
      });
    }

    const payload = await verifyAccessToken(token);

    if (!payload.sub) {
      return res.status(401).json({
        message: 'Invalid access token',
      });
    }

    req.user = {
      id: payload.sub,
    };

    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired access token',
    });
  }
}
