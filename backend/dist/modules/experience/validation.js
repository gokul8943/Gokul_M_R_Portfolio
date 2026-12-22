"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.querySchema = exports.experienceIdSchema = exports.updateExperienceSchema = exports.createExperienceSchema = void 0;
const zod_1 = require("zod");
const uuidSchema = zod_1.z.string().uuid('Invalid ID format');
exports.createExperienceSchema = zod_1.z.object({
    company: zod_1.z.string().min(1, 'Company is required').max(200),
    role: zod_1.z.string().min(1, 'Role is required').max(200),
    employmentType: zod_1.z.enum(['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship']).optional(),
    location: zod_1.z.string().optional(),
    startDate: zod_1.z.string().datetime('Invalid start date'),
    endDate: zod_1.z.string().datetime('Invalid end date').optional(),
    isCurrent: zod_1.z.boolean().optional(),
    description: zod_1.z.string().optional(),
    responsibilities: zod_1.z.array(zod_1.z.string()).optional(),
    achievements: zod_1.z.array(zod_1.z.string()).optional(),
    displayOrder: zod_1.z.number().int().nonnegative().optional(),
    isVisible: zod_1.z.boolean().optional(),
    technologyIds: zod_1.z.array(uuidSchema).optional(),
}).refine((data) => {
    if (data.isCurrent && data.endDate) {
        return false; // Current employment should not have an end date
    }
    return true;
}, {
    message: 'Current employment should not have an end date',
    path: ['endDate'],
});
exports.updateExperienceSchema = zod_1.z.object({
    company: zod_1.z.string().min(1).max(200).optional(),
    role: zod_1.z.string().min(1).max(200).optional(),
    employmentType: zod_1.z.enum(['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship']).optional(),
    location: zod_1.z.string().optional(),
    startDate: zod_1.z.string().datetime('Invalid start date').optional(),
    endDate: zod_1.z.string().datetime('Invalid end date').optional(),
    isCurrent: zod_1.z.boolean().optional(),
    description: zod_1.z.string().optional(),
    responsibilities: zod_1.z.array(zod_1.z.string()).optional(),
    achievements: zod_1.z.array(zod_1.z.string()).optional(),
    displayOrder: zod_1.z.number().int().nonnegative().optional(),
    isVisible: zod_1.z.boolean().optional(),
    technologyIds: zod_1.z.array(uuidSchema).optional(),
});
exports.experienceIdSchema = zod_1.z.object({
    id: uuidSchema,
});
exports.querySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().positive().default(1),
    limit: zod_1.z.coerce.number().int().positive().max(100).default(20),
    sortBy: zod_1.z.string().default('startDate'),
    sortOrder: zod_1.z.enum(['asc', 'desc']).default('desc'),
    isVisible: zod_1.z.coerce.boolean().optional(),
    search: zod_1.z.string().optional(),
});
//# sourceMappingURL=validation.js.map