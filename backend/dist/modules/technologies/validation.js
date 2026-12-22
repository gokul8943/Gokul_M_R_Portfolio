"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.querySchema = exports.technologyIdSchema = exports.updateTechnologySchema = exports.createTechnologySchema = void 0;
const zod_1 = require("zod");
const uuidSchema = zod_1.z.string().uuid('Invalid ID format');
exports.createTechnologySchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Name is required').max(100),
    category: zod_1.z.enum([
        'Frontend',
        'Backend',
        'Database',
        'DevOps',
        'Tools',
        'AI & Integration',
    ]),
    icon: zod_1.z.string().optional(),
    experienceLevel: zod_1.z.string().optional(),
    displayOrder: zod_1.z.number().int().nonnegative().optional(),
    isVisible: zod_1.z.boolean().optional(),
});
exports.updateTechnologySchema = zod_1.z.object({
    name: zod_1.z.string().min(1).max(100).optional(),
    category: zod_1.z.enum([
        'Frontend',
        'Backend',
        'Database',
        'DevOps',
        'Tools',
        'AI & Integration',
    ]).optional(),
    icon: zod_1.z.string().optional(),
    experienceLevel: zod_1.z.string().optional(),
    displayOrder: zod_1.z.number().int().nonnegative().optional(),
    isVisible: zod_1.z.boolean().optional(),
});
exports.technologyIdSchema = zod_1.z.object({
    id: uuidSchema,
});
exports.querySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().positive().default(1),
    limit: zod_1.z.coerce.number().int().positive().max(100).default(50),
    sortBy: zod_1.z.string().default('displayOrder'),
    sortOrder: zod_1.z.enum(['asc', 'desc']).default('asc'),
    category: zod_1.z.string().optional(),
    isVisible: zod_1.z.coerce.boolean().optional(),
    search: zod_1.z.string().optional(),
});
//# sourceMappingURL=validation.js.map