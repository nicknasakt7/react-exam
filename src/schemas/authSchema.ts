import z from 'zod';

// const roleSchenma = z.enum(['PATIENT', 'DOCTER']);
export const registerSchema = z.object({
  username: z.string().min(3).max(30),
  password: z.string().min(8),
  role: z.enum(['PATIENT', 'DOCTOR']).optional().default('PATIENT'),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  username: z.string().min(3, 'username is required'),
  password: z.string().min(3, 'password is required'),
});
export type LoginInput = z.infer<typeof loginSchema>;
