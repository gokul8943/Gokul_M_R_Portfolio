import { z } from 'zod';
export declare const createExperienceSchema: z.ZodEffects<z.ZodObject<{
    company: z.ZodString;
    role: z.ZodString;
    employmentType: z.ZodOptional<z.ZodEnum<["Full-time", "Part-time", "Contract", "Freelance", "Internship"]>>;
    location: z.ZodOptional<z.ZodString>;
    startDate: z.ZodString;
    endDate: z.ZodOptional<z.ZodString>;
    isCurrent: z.ZodOptional<z.ZodBoolean>;
    description: z.ZodOptional<z.ZodString>;
    responsibilities: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    achievements: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    displayOrder: z.ZodOptional<z.ZodNumber>;
    isVisible: z.ZodOptional<z.ZodBoolean>;
    technologyIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    company: string;
    role: string;
    startDate: string;
    displayOrder?: number | undefined;
    technologyIds?: string[] | undefined;
    isVisible?: boolean | undefined;
    employmentType?: "Full-time" | "Part-time" | "Contract" | "Freelance" | "Internship" | undefined;
    location?: string | undefined;
    endDate?: string | undefined;
    isCurrent?: boolean | undefined;
    description?: string | undefined;
    responsibilities?: string[] | undefined;
    achievements?: string[] | undefined;
}, {
    company: string;
    role: string;
    startDate: string;
    displayOrder?: number | undefined;
    technologyIds?: string[] | undefined;
    isVisible?: boolean | undefined;
    employmentType?: "Full-time" | "Part-time" | "Contract" | "Freelance" | "Internship" | undefined;
    location?: string | undefined;
    endDate?: string | undefined;
    isCurrent?: boolean | undefined;
    description?: string | undefined;
    responsibilities?: string[] | undefined;
    achievements?: string[] | undefined;
}>, {
    company: string;
    role: string;
    startDate: string;
    displayOrder?: number | undefined;
    technologyIds?: string[] | undefined;
    isVisible?: boolean | undefined;
    employmentType?: "Full-time" | "Part-time" | "Contract" | "Freelance" | "Internship" | undefined;
    location?: string | undefined;
    endDate?: string | undefined;
    isCurrent?: boolean | undefined;
    description?: string | undefined;
    responsibilities?: string[] | undefined;
    achievements?: string[] | undefined;
}, {
    company: string;
    role: string;
    startDate: string;
    displayOrder?: number | undefined;
    technologyIds?: string[] | undefined;
    isVisible?: boolean | undefined;
    employmentType?: "Full-time" | "Part-time" | "Contract" | "Freelance" | "Internship" | undefined;
    location?: string | undefined;
    endDate?: string | undefined;
    isCurrent?: boolean | undefined;
    description?: string | undefined;
    responsibilities?: string[] | undefined;
    achievements?: string[] | undefined;
}>;
export declare const updateExperienceSchema: z.ZodObject<{
    company: z.ZodOptional<z.ZodString>;
    role: z.ZodOptional<z.ZodString>;
    employmentType: z.ZodOptional<z.ZodEnum<["Full-time", "Part-time", "Contract", "Freelance", "Internship"]>>;
    location: z.ZodOptional<z.ZodString>;
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodString>;
    isCurrent: z.ZodOptional<z.ZodBoolean>;
    description: z.ZodOptional<z.ZodString>;
    responsibilities: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    achievements: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    displayOrder: z.ZodOptional<z.ZodNumber>;
    isVisible: z.ZodOptional<z.ZodBoolean>;
    technologyIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    displayOrder?: number | undefined;
    technologyIds?: string[] | undefined;
    isVisible?: boolean | undefined;
    company?: string | undefined;
    role?: string | undefined;
    employmentType?: "Full-time" | "Part-time" | "Contract" | "Freelance" | "Internship" | undefined;
    location?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | undefined;
    isCurrent?: boolean | undefined;
    description?: string | undefined;
    responsibilities?: string[] | undefined;
    achievements?: string[] | undefined;
}, {
    displayOrder?: number | undefined;
    technologyIds?: string[] | undefined;
    isVisible?: boolean | undefined;
    company?: string | undefined;
    role?: string | undefined;
    employmentType?: "Full-time" | "Part-time" | "Contract" | "Freelance" | "Internship" | undefined;
    location?: string | undefined;
    startDate?: string | undefined;
    endDate?: string | undefined;
    isCurrent?: boolean | undefined;
    description?: string | undefined;
    responsibilities?: string[] | undefined;
    achievements?: string[] | undefined;
}>;
export declare const experienceIdSchema: z.ZodObject<{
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
    isVisible: z.ZodOptional<z.ZodBoolean>;
    search: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    sortBy: string;
    sortOrder: "asc" | "desc";
    search?: string | undefined;
    isVisible?: boolean | undefined;
}, {
    search?: string | undefined;
    page?: number | undefined;
    limit?: number | undefined;
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
    isVisible?: boolean | undefined;
}>;
export type CreateExperienceInput = z.infer<typeof createExperienceSchema>;
export type UpdateExperienceInput = z.infer<typeof updateExperienceSchema>;
export type ExperienceQuery = z.infer<typeof querySchema>;
//# sourceMappingURL=validation.d.ts.map