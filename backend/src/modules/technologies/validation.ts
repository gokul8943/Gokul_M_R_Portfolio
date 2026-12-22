import { z } from 'zod';

const uuidSchema = z.string().uuid('Invalid ID format');

export const createTechnologySchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  category: z.enum([
    'Frontend',
    'Backend',
    'Database',
    'DevOps',
    'Tools',
    'AI & Integration',
  ]),
  icon: z.string().optional(),
  experienceLevel: z.string().optional(),
  displayOrder: z.number().int().nonnegative().optional(),
  isVisible: z.boolean().optional(),
});

export const updateTechnologySchema = z.object({
  name: z.string().min(1).max(100).optional(),
  category: z.enum([
    'Frontend',
    'Backend',
    'Database',
    'DevOps',
    'Tools',
    'AI & Integration',
  ]).optional(),
  icon: z.string().optional(),
  experienceLevel: z.string().optional(),
  displayOrder: z.number().int().nonnegative().optional(),
  isVisible: z.boolean().optional(),
});

export const technologyIdSchema = z.object({
  id: uuidSchema,
});

export const querySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(50),
  sortBy: z.string().default('displayOrder'),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
  category: z.string().optional(),
  isVisible: z.coerce.boolean().optional(),
  search: z.string().optional(),
});

export type CreateTechnologyInput = z.infer<typeof createTechnologySchema>;
export type UpdateTechnologyInput = z.infer<typeof updateTechnologySchema>;
export type TechnologyQuery = z.infer<typeof querySchema>;
