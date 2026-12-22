import { z } from 'zod';
export declare const createTechnologySchema: z.ZodObject<{
    name: z.ZodString;
    category: z.ZodEnum<["Frontend", "Backend", "Database", "DevOps", "Tools", "AI & Integration"]>;
    icon: z.ZodOptional<z.ZodString>;
    experienceLevel: z.ZodOptional<z.ZodString>;
    displayOrder: z.ZodOptional<z.ZodNumber>;
    isVisible: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    name: string;
    category: "Frontend" | "Backend" | "Database" | "DevOps" | "Tools" | "AI & Integration";
    displayOrder?: number | undefined;
    icon?: string | undefined;
    experienceLevel?: string | undefined;
    isVisible?: boolean | undefined;
}, {
    name: string;
    category: "Frontend" | "Backend" | "Database" | "DevOps" | "Tools" | "AI & Integration";
    displayOrder?: number | undefined;
    icon?: string | undefined;
    experienceLevel?: string | undefined;
    isVisible?: boolean | undefined;
}>;
export declare const updateTechnologySchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodEnum<["Frontend", "Backend", "Database", "DevOps", "Tools", "AI & Integration"]>>;
    icon: z.ZodOptional<z.ZodString>;
    experienceLevel: z.ZodOptional<z.ZodString>;
    displayOrder: z.ZodOptional<z.ZodNumber>;
    isVisible: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    category?: "Frontend" | "Backend" | "Database" | "DevOps" | "Tools" | "AI & Integration" | undefined;
    displayOrder?: number | undefined;
    icon?: string | undefined;
    experienceLevel?: string | undefined;
    isVisible?: boolean | undefined;
}, {
    name?: string | undefined;
    category?: "Frontend" | "Backend" | "Database" | "DevOps" | "Tools" | "AI & Integration" | undefined;
    displayOrder?: number | undefined;
    icon?: string | undefined;
    experienceLevel?: string | undefined;
    isVisible?: boolean | undefined;
}>;
export declare const technologyIdSchema: z.ZodObject<{
    id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
}, {
    id: string;
}>;
export declare const querySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
    sortBy: z.ZodDefault<z.ZodString>;
    sortOrder: z.ZodDefault<z.ZodEnum<["asc", "desc"]>>;
    category: z.ZodOptional<z.ZodString>;
    isVisible: z.ZodOptional<z.ZodBoolean>;
    search: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    sortBy: string;
    sortOrder: "asc" | "desc";
    search?: string | undefined;
    category?: string | undefined;
    isVisible?: boolean | undefined;
}, {
    search?: string | undefined;
    category?: string | undefined;
    page?: number | undefined;
    limit?: number | undefined;
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
    isVisible?: boolean | undefined;
}>;
export type CreateTechnologyInput = z.infer<typeof createTechnologySchema>;
export type UpdateTechnologyInput = z.infer<typeof updateTechnologySchema>;
export type TechnologyQuery = z.infer<typeof querySchema>;
//# sourceMappingURL=validation.d.ts.map