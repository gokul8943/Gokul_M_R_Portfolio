import type { CreateExperienceInput, UpdateExperienceInput } from './validation';
export declare const getExperience: (query: any, adminMode?: boolean) => Promise<{
    experience: ({
        technologies: ({
            technology: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                category: string;
                displayOrder: number;
                icon: string | null;
                experienceLevel: string | null;
                isVisible: boolean;
            };
        } & {
            technologyId: string;
            experienceId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        displayOrder: number;
        isVisible: boolean;
        company: string;
        role: string;
        employmentType: string | null;
        location: string | null;
        startDate: Date;
        endDate: Date | null;
        isCurrent: boolean;
        description: string | null;
        responsibilities: import("@prisma/client/runtime/library").JsonValue | null;
        achievements: import("@prisma/client/runtime/library").JsonValue | null;
    })[];
    total: number;
    page: number;
    limit: number;
}>;
export declare const getExperienceById: (id: string) => import(".prisma/client").Prisma.Prisma__ExperienceClient<({
    technologies: ({
        technology: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            category: string;
            displayOrder: number;
            icon: string | null;
            experienceLevel: string | null;
            isVisible: boolean;
        };
    } & {
        technologyId: string;
        experienceId: string;
    })[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    displayOrder: number;
    isVisible: boolean;
    company: string;
    role: string;
    employmentType: string | null;
    location: string | null;
    startDate: Date;
    endDate: Date | null;
    isCurrent: boolean;
    description: string | null;
    responsibilities: import("@prisma/client/runtime/library").JsonValue | null;
    achievements: import("@prisma/client/runtime/library").JsonValue | null;
}) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
export declare const createExperienceService: (input: CreateExperienceInput) => Promise<{
    technologies: ({
        technology: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            category: string;
            displayOrder: number;
            icon: string | null;
            experienceLevel: string | null;
            isVisible: boolean;
        };
    } & {
        technologyId: string;
        experienceId: string;
    })[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    displayOrder: number;
    isVisible: boolean;
    company: string;
    role: string;
    employmentType: string | null;
    location: string | null;
    startDate: Date;
    endDate: Date | null;
    isCurrent: boolean;
    description: string | null;
    responsibilities: import("@prisma/client/runtime/library").JsonValue | null;
    achievements: import("@prisma/client/runtime/library").JsonValue | null;
}>;
export declare const updateExperienceService: (id: string, input: UpdateExperienceInput) => Promise<{
    technologies: ({
        technology: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            category: string;
            displayOrder: number;
            icon: string | null;
            experienceLevel: string | null;
            isVisible: boolean;
        };
    } & {
        technologyId: string;
        experienceId: string;
    })[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    displayOrder: number;
    isVisible: boolean;
    company: string;
    role: string;
    employmentType: string | null;
    location: string | null;
    startDate: Date;
    endDate: Date | null;
    isCurrent: boolean;
    description: string | null;
    responsibilities: import("@prisma/client/runtime/library").JsonValue | null;
    achievements: import("@prisma/client/runtime/library").JsonValue | null;
}>;
export declare const deleteExperienceService: (id: string) => import(".prisma/client").Prisma.Prisma__ExperienceClient<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    displayOrder: number;
    isVisible: boolean;
    company: string;
    role: string;
    employmentType: string | null;
    location: string | null;
    startDate: Date;
    endDate: Date | null;
    isCurrent: boolean;
    description: string | null;
    responsibilities: import("@prisma/client/runtime/library").JsonValue | null;
    achievements: import("@prisma/client/runtime/library").JsonValue | null;
}, never, import("@prisma/client/runtime/library").DefaultArgs>;
//# sourceMappingURL=service.d.ts.map