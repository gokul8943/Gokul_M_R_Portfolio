"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.querySchema = exports.projectIdSchema = exports.updateProjectSchema = exports.createProjectSchema = void 0;
const zod_1 = require("zod");
const uuidSchema = zod_1.z.string().uuid('Invalid ID format');
exports.createProjectSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, 'Title is required').max(200),
    slug: zod_1.z.string().min(1, 'Slug is required').max(200).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
    shortDescription: zod_1.z.string().min(1, 'Short description is required').max(500),
    fullDescription: zod_1.z.string().optional(),
    thumbnail: zod_1.z.string().url('Invalid thumbnail URL').optional().or(zod_1.z.literal('')),
    githubUrl: zod_1.z.string().url('Invalid GitHub URL').optional().or(zod_1.z.literal('')),
    liveDemoUrl: zod_1.z.string().url('Invalid live demo URL').optional().or(zod_1.z.literal('')),
    category: zod_1.z.string().optional(),
    featured: zod_1.z.boolean().optional(),
    published: zod_1.z.boolean().optional(),
    displayOrder: zod_1.z.number().int().nonnegative().optional(),
    technologyIds: zod_1.z.array(uuidSchema).optional(),
});
exports.updateProjectSchema = zod_1.z.object({
    title: zod_1.z.string().min(1).max(200).optional(),
    slug: zod_1.z.string().min(1).max(200).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens').optional(),
    shortDescription: zod_1.z.string().min(1).max(500).optional(),
    fullDescription: zod_1.z.string().optional(),
    thumbnail: zod_1.z.string().url('Invalid thumbnail URL').optional().or(zod_1.z.literal('')),
    githubUrl: zod_1.z.string().url('Invalid GitHub URL').optional().or(zod_1.z.literal('')),
    liveDemoUrl: zod_1.z.string().url('Invalid live demo URL').optional().or(zod_1.z.literal('')),
    category: zod_1.z.string().optional(),
    featured: zod_1.z.boolean().optional(),
    published: zod_1.z.boolean().optional(),
    displayOrder: zod_1.z.number().int().nonnegative().optional(),
    technologyIds: zod_1.z.array(uuidSchema).optional(),
});
exports.projectIdSchema = zod_1.z.object({
    id: uuidSchema,
});
exports.querySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().positive().default(1),
    limit: zod_1.z.coerce.number().int().positive().max(100).default(20),
    sortBy: zod_1.z.string().default('displayOrder'),
    sortOrder: zod_1.z.enum(['asc', 'desc']).default('asc'),
    featured: zod_1.z.coerce.boolean().optional(),
    published: zod_1.z.coerce.boolean().optional(),
    category: zod_1.z.string().optional(),
    search: zod_1.z.string().optional(),
});
//# sourceMappingURL=validation.js.map