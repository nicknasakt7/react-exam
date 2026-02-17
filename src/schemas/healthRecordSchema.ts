import z from 'zod';

export const healthRecordSchema = z.object({
  type: z.string().min(1).max(100),
  value: z.string().optional().default('120/80'),
  unit: z.string().optional().default('mmHg'),
  note: z.string().optional().default('Normal reading'),
});

export type HealthRecordInput = z.infer<typeof healthRecordSchema>;

export const healthRecordPaginationSchema = z.object({
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(10),
});

export type HealthRecordPagination = z.infer<
  typeof healthRecordPaginationSchema
>;
