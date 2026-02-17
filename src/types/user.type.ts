import z from 'zod';

export type User = {
  id: number;
  username: string;
  role: ['PATIENT', 'DOCTOR'];
};

const roleSchema = z.enum(['admin', 'user']);

export const userSchema = z.object({
  id: z.string(),
  username: z.string(),
  role: roleSchema,
  accessToken: z.string(),
});
