import { z } from 'zod';

const uuidSchema = z.string().uuid('Invalid ID format');

export const createExperienceSchema = z.object({
  company: z.string().min(1, 'Company is required').max(200),
  role: z.string().min(1, 'Role is required').max(200),
  employmentType: z.enum(['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship']).optional(),
  location: z.string().optional(),
  startDate: z.string().datetime('Invalid start date'),
  endDate: z.string().datetime('Invalid end date').optional(),
  isCurrent: z.boolean().optional(),
  description: z.string().optional(),
  responsibilities: z.array(z.string()).optional(),
  achievements: z.array(z.string()).optional(),
  displayOrder: z.number().int().nonnegative().optional(),
  isVisible: z.boolean().optional(),
  technologyIds: z.array(uuidSchema).optional(),
}).refine((data) => {
  if (data.isCurrent && data.endDate) {
    return false; // Current employment should not have an end date
  }
  return true;
}, {
  message: 'Current employment should not have an end date',
  path: ['endDate'],
});

export const updateExperienceSchema = z.object({
  company: z.string().min(1).max(200).optional(),
  role: z.string().min(1).max(200).optional(),
  employmentType: z.enum(['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship']).optional(),
  location: z.string().optional(),
  startDate: z.string().datetime('Invalid start date').optional(),
  endDate: z.string().datetime('Invalid end date').optional(),
  isCurrent: z.boolean().optional(),
  description: z.string().optional(),
  responsibilities: z.array(z.string()).optional(),
  achievements: z.array(z.string()).optional(),
  displayOrder: z.number().int().nonnegative().optional(),
  isVisible: z.boolean().optional(),
  technologyIds: z.array(uuidSchema).optional(),
});

export const experienceIdSchema = z.object({
  id: uuidSchema,
});

export const querySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  sortBy: z.string().default('startDate'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  isVisible: z.coerce.boolean().optional(),
  search: z.string().optional(),
});

export type CreateExperienceInput = z.infer<typeof createExperienceSchema>;
export type UpdateExperienceInput = z.infer<typeof updateExperienceSchema>;
export type ExperienceQuery = z.infer<typeof querySchema>;
