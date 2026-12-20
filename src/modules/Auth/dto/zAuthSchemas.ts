import z from 'zod';

export const loginSchemas = z.object({
  email: z.email({ message: 'Invalid email address' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters long' }),
});

export const tokenSchemas = z.object({
  refreshToken: z.jwt({
    message: 'Token invalid or expired',
  }),
});

export type LoginSchemas = z.infer<typeof loginSchemas>;
export type TokenSchemas = z.infer<typeof tokenSchemas>;
