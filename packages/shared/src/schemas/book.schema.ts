import { z } from 'zod';

export const SortOptionSchema = z.enum(['price_asc', 'price_desc', 'title_asc', 'title_desc']);

export const BookQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  publisher: z.string().trim().max(120).optional(),
  class: z.string().trim().max(60).optional(),
  category: z.string().trim().max(80).optional(),
  sort: SortOptionSchema.optional(),
});

export const BookIdParamSchema = z.object({
  id: z
    .string()
    .trim()
    .min(1)
    .max(80)
    .regex(/^[a-z0-9-]+$/, 'Invalid book ID format'),
});

export const BookSeedRecordSchema = z.object({
  id: z
    .string()
    .trim()
    .min(1)
    .regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(1).max(200),
  author: z.string().trim().min(1),
  publisher: z.string().trim().min(1),
  class_grade: z.string().trim().min(1),
  category: z.string().trim().min(1),
  edition: z.string().trim().min(1).nullable(),
  isbn: z.string().trim().min(1).nullable(),
  price_pkr: z.number().int().nonnegative(),
  cover_url: z.string().trim().min(1).nullable(),
  description: z.string().trim().min(1).nullable(),
});
