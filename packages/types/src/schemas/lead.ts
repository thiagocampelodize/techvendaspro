import { z } from 'zod';

export const leadSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  stage: z.string().min(1),
  score: z.number().int().min(0).max(100)
});

export type Lead = z.infer<typeof leadSchema>;
