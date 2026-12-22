import { z } from 'zod';

const uuidSchema = z.string().uuid('Invalid ID format');

export const createProjectSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  slug: z.string().min(1, 'Slug is required').max(200).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  shortDescription: z.string().min(1, 'Short description is required').max(500),
  fullDescription: z.string().optional(),
  thumbnail: z.string().url('Invalid thumbnail URL').optional().or(z.literal('')),
  githubUrl: z.string().url('Invalid GitHub URL').optional().or(z.literal('')),
  liveDemoUrl: z.string().url('Invalid live demo URL').optional().or(z.literal('')),
  category: z.string().optional(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
  displayOrder: z.number().int().nonnegative().optional(),
  technologyIds: z.array(uuidSchema).optional(),
});

export const updateProjectSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  slug: z.string().min(1).max(200).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens').optional(),
  shortDescription: z.string().min(1).max(500).optional(),
  fullDescription: z.string().optional(),
  thumbnail: z.string().url('Invalid thumbnail URL').optional().or(z.literal('')),
  githubUrl: z.string().url('Invalid GitHub URL').optional().or(z.literal('')),
  liveDemoUrl: z.string().url('Invalid live demo URL').optional().or(z.literal('')),
  category: z.string().optional(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
  displayOrder: z.number().int().nonnegative().optional(),
  technologyIds: z.array(uuidSchema).optional(),
});

export const projectIdSchema = z.object({
  id: uuidSchema,
});

export const querySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  sortBy: z.string().default('displayOrder'),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
  featured: z.coerce.boolean().optional(),
  published: z.coerce.boolean().optional(),
  category: z.string().optional(),
  search: z.string().optional(),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
export type ProjectQuery = z.infer<typeof querySchema>;
