import z from 'zod';

export const resetCodeAndNewPasswordSchemas = z.object({
  code: z.number({ message: 'Code invalid' }),
  newPassword: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters long' }),
});

export const resetEmailSchemas = z.object({
  email: z.email({ message: 'Invalid email address' }),
});

export type ResetCodeAndNewPasswordSchemas = z.infer<
  typeof resetCodeAndNewPasswordSchemas
>;
export type ResetEmailSchemas = z.infer<typeof resetEmailSchemas>;
