import type { CreateTechnologyInput, UpdateTechnologyInput } from './validation';
export declare const getTechnologies: (query: any, adminMode?: boolean) => Promise<{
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
export declare const getTechnologyById: (id: string) => import(".prisma/client").Prisma.Prisma__TechnologyClient<({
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
            responsibilities: import("@prisma/client/runtime/library").JsonValue | null;
            achievements: import("@prisma/client/runtime/library").JsonValue | null;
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
export declare const createTechnologyService: (input: CreateTechnologyInput) => import(".prisma/client").Prisma.Prisma__TechnologyClient<{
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
export declare const updateTechnologyService: (id: string, input: UpdateTechnologyInput) => import(".prisma/client").Prisma.Prisma__TechnologyClient<{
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
export declare const deleteTechnologyService: (id: string) => import(".prisma/client").Prisma.Prisma__TechnologyClient<{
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
//# sourceMappingURL=service.d.ts.map