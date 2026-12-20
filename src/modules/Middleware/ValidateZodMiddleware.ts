import type { Request, Response, NextFunction } from 'express';
import type { ZodType } from 'zod';
import z from 'zod';

export function validate(schema: ZodType) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse({
      ...req.params,
      ...req.body,
      ...req.query,
    });

    if (!result.success) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: z.treeifyError(result.error),
      });
    }

    req.body = result.data;

    next();
  };
}
