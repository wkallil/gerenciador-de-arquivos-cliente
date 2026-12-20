import type { Request, Response, NextFunction } from 'express';

export function isOwnerMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const { id } = req.params;

  if (id !== req.user?.id) {
    return res.status(403).json({
      message: 'You do not have permission to access this user',
    });
  }

  next();
}
