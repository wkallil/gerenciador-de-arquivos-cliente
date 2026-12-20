import z from 'zod';

export const createUserSchema = z.object({
  name: z
    .string()
    .min(3, { message: 'Name must be at least 3 characters long' })
    .optional(),
  email: z.email({ message: 'Invalid email address' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters long' }),
});

export const updateUserSchema = z.object({
  name: z
    .string()
    .min(3, { message: 'Name must be at least 3 characters long' }),
  id: z.uuid({ message: 'Invalid user ID' }),
});

export const getUserByIdSchema = z.object({
  id: z.uuid({ message: 'Invalid user ID' }),
});

export type CreateUserDTO = z.infer<typeof createUserSchema>;
export type UpdateUserDTO = z.infer<typeof updateUserSchema>;
export type GetUserByIdDTO = z.infer<typeof getUserByIdSchema>;
