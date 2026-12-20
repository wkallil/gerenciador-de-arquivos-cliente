import z from 'zod';

export const createUserClientFilesSchema = z.object({
  name: z
    .string()
    .min(3, { message: 'Name must be at least 3 characters long' }),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Date must be in YYYY-MM-DD format',
  }),
  description: z
    .string()
    .min(3, { message: 'Name must be at least 3 characters long' })
    .optional(),
});

export const updateUserClientFilesSchema = z.object({
  name: z
    .string()
    .min(3, { message: 'Name must be at least 3 characters long' })
    .optional(),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, {
      message: 'Date must be in YYYY-MM-DD format',
    })
    .optional(),
  description: z
    .string()
    .min(3, { message: 'Description must be at least 3 characters long' })
    .optional(),
});

export const getUserByIdSClientfilesSchema = z.object({
  clientId: z.uuid({ message: 'Invalid client ID' }),
  fileId: z.uuid({
    message: 'Invalid file ID',
  }),
});

export type CreateUserClientFilesSchemaDto = z.infer<
  typeof createUserClientFilesSchema
>;
export type UpdateUserClientFilesSchemaDto = z.infer<
  typeof updateUserClientFilesSchema
>;
export type GetUserByIdSClientfilesSchemaDto = z.infer<
  typeof getUserByIdSClientfilesSchema
>;
