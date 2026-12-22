import { Prisma } from '@prisma/client';
import type { ExperienceQuery } from './validation';
export declare const findAllExperience: (query: ExperienceQuery, adminMode?: boolean) => Promise<{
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
        responsibilities: Prisma.JsonValue | null;
        achievements: Prisma.JsonValue | null;
    })[];
    total: number;
    page: number;
    limit: number;
}>;
export declare const findExperienceById: (id: string) => Prisma.Prisma__ExperienceClient<({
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
    responsibilities: Prisma.JsonValue | null;
    achievements: Prisma.JsonValue | null;
}) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
export declare const createExperience: (data: Prisma.ExperienceCreateInput) => Prisma.Prisma__ExperienceClient<{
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
    responsibilities: Prisma.JsonValue | null;
    achievements: Prisma.JsonValue | null;
}, never, import("@prisma/client/runtime/library").DefaultArgs>;
export declare const updateExperience: (id: string, data: Prisma.ExperienceUpdateInput) => Prisma.Prisma__ExperienceClient<{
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
    responsibilities: Prisma.JsonValue | null;
    achievements: Prisma.JsonValue | null;
}, never, import("@prisma/client/runtime/library").DefaultArgs>;
export declare const deleteExperience: (id: string) => Prisma.Prisma__ExperienceClient<{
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
    responsibilities: Prisma.JsonValue | null;
    achievements: Prisma.JsonValue | null;
}, never, import("@prisma/client/runtime/library").DefaultArgs>;
//# sourceMappingURL=repository.d.ts.map