import { z } from 'zod';
export declare const createProjectSchema: z.ZodObject<{
    title: z.ZodString;
    slug: z.ZodString;
    shortDescription: z.ZodString;
    fullDescription: z.ZodOptional<z.ZodString>;
    thumbnail: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    githubUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    liveDemoUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    category: z.ZodOptional<z.ZodString>;
    featured: z.ZodOptional<z.ZodBoolean>;
    published: z.ZodOptional<z.ZodBoolean>;
    displayOrder: z.ZodOptional<z.ZodNumber>;
    technologyIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    title: string;
    slug: string;
    shortDescription: string;
    fullDescription?: string | undefined;
    thumbnail?: string | undefined;
    githubUrl?: string | undefined;
    liveDemoUrl?: string | undefined;
    category?: string | undefined;
    featured?: boolean | undefined;
    published?: boolean | undefined;
    displayOrder?: number | undefined;
    technologyIds?: string[] | undefined;
}, {
    title: string;
    slug: string;
    shortDescription: string;
    fullDescription?: string | undefined;
    thumbnail?: string | undefined;
    githubUrl?: string | undefined;
    liveDemoUrl?: string | undefined;
    category?: string | undefined;
    featured?: boolean | undefined;
    published?: boolean | undefined;
    displayOrder?: number | undefined;
    technologyIds?: string[] | undefined;
}>;
export declare const updateProjectSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    slug: z.ZodOptional<z.ZodString>;
    shortDescription: z.ZodOptional<z.ZodString>;
    fullDescription: z.ZodOptional<z.ZodString>;
    thumbnail: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    githubUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    liveDemoUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    category: z.ZodOptional<z.ZodString>;
    featured: z.ZodOptional<z.ZodBoolean>;
    published: z.ZodOptional<z.ZodBoolean>;
    displayOrder: z.ZodOptional<z.ZodNumber>;
    technologyIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    title?: string | undefined;
    slug?: string | undefined;
    shortDescription?: string | undefined;
    fullDescription?: string | undefined;
    thumbnail?: string | undefined;
    githubUrl?: string | undefined;
    liveDemoUrl?: string | undefined;
    category?: string | undefined;
    featured?: boolean | undefined;
    published?: boolean | undefined;
    displayOrder?: number | undefined;
    technologyIds?: string[] | undefined;
}, {
    title?: string | undefined;
    slug?: string | undefined;
    shortDescription?: string | undefined;
    fullDescription?: string | undefined;
    thumbnail?: string | undefined;
    githubUrl?: string | undefined;
    liveDemoUrl?: string | undefined;
    category?: string | undefined;
    featured?: boolean | undefined;
    published?: boolean | undefined;
    displayOrder?: number | undefined;
    technologyIds?: string[] | undefined;
}>;
export declare const projectIdSchema: z.ZodObject<{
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
    featured: z.ZodOptional<z.ZodBoolean>;
    published: z.ZodOptional<z.ZodBoolean>;
    category: z.ZodOptional<z.ZodString>;
    search: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    sortBy: string;
    sortOrder: "asc" | "desc";
    search?: string | undefined;
    category?: string | undefined;
    featured?: boolean | undefined;
    published?: boolean | undefined;
}, {
    search?: string | undefined;
    category?: string | undefined;
    featured?: boolean | undefined;
    published?: boolean | undefined;
    page?: number | undefined;
    limit?: number | undefined;
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
}>;
export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
export type ProjectQuery = z.infer<typeof querySchema>;
//# sourceMappingURL=validation.d.ts.map