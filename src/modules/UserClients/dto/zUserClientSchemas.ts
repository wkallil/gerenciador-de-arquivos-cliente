import z from 'zod';

export const createUserClientSchema = z.object({
  name: z
    .string()
    .min(3, { message: 'Name must be at least 3 characters long' }),
  email: z.email({ message: 'Invalid email address' }),
  phone: z
    .string()
    .min(11, { message: 'Phone must be at least 11 characters long' })
    .optional(),
});

export const updateUserClientSchema = z.object({
  id: z.uuid({ message: 'Invalid user ID' }),
  name: z
    .string()
    .min(3, { message: 'Name must be at least 3 characters long' })
    .optional(),
  email: z.email({ message: 'Invalid email address' }).optional(),
  phone: z
    .string()
    .min(11, { message: 'Phone must be at least 11 characters long' })
    .optional(),
});

export const getUserByIdSClientchema = z.object({
  id: z.uuid({ message: 'Invalid user ID' }),
});

export type CreateUserClientDTO = z.infer<typeof createUserClientSchema>;
export type UpdateUserClientDTO = z.infer<typeof updateUserClientSchema>;
export type GetUserByIdClientDTO = z.infer<typeof getUserByIdSClientchema>;
