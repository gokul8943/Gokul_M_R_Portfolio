import { Prisma } from '@prisma/client';
import type { TechnologyQuery } from './validation';
export declare const findAllTechnologies: (query: TechnologyQuery, adminMode?: boolean) => Promise<{
    technologies: {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        category: string;
        displayOrder: number;
        icon: string | null;
        experienceLevel: string | null;
        isVisible: boolean;
    }[];
    total: number;
    page: number;
    limit: number;
}>;
export declare const findTechnologyById: (id: string) => Prisma.Prisma__TechnologyClient<({
    projects: ({
        project: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            slug: string;
            shortDescription: string;
            fullDescription: string | null;
            thumbnail: string | null;
            githubUrl: string | null;
            liveDemoUrl: string | null;
            category: string | null;
            featured: boolean;
            published: boolean;
            displayOrder: number;
        };
    } & {
        projectId: string;
        technologyId: string;
    })[];
    experiences: ({
        experience: {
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
        };
    } & {
        technologyId: string;
        experienceId: string;
    })[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    name: string;
    category: string;
    displayOrder: number;
    icon: string | null;
    experienceLevel: string | null;
    isVisible: boolean;
}) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
export declare const createTechnology: (data: Prisma.TechnologyCreateInput) => Prisma.Prisma__TechnologyClient<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    name: string;
    category: string;
    displayOrder: number;
    icon: string | null;
    experienceLevel: string | null;
    isVisible: boolean;
}, never, import("@prisma/client/runtime/library").DefaultArgs>;
export declare const updateTechnology: (id: string, data: Prisma.TechnologyUpdateInput) => Prisma.Prisma__TechnologyClient<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    name: string;
    category: string;
    displayOrder: number;
    icon: string | null;
    experienceLevel: string | null;
    isVisible: boolean;
}, never, import("@prisma/client/runtime/library").DefaultArgs>;
export declare const deleteTechnology: (id: string) => Prisma.Prisma__TechnologyClient<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    name: string;
    category: string;
    displayOrder: number;
    icon: string | null;
    experienceLevel: string | null;
    isVisible: boolean;
}, never, import("@prisma/client/runtime/library").DefaultArgs>;
//# sourceMappingURL=repository.d.ts.map