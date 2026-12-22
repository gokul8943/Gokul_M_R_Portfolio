import type { CreateProjectInput, UpdateProjectInput } from './validation';
export declare const getProjects: (query: any, adminMode?: boolean) => Promise<{
    projects: ({
        images: {
            id: string;
            createdAt: Date;
            displayOrder: number;
            projectId: string;
            url: string;
            alt: string | null;
        }[];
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
            projectId: string;
            technologyId: string;
        })[];
    } & {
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
    })[];
    total: number;
    page: number;
    limit: number;
}>;
export declare const getFeaturedProjects: () => import(".prisma/client").Prisma.PrismaPromise<({
    images: {
        id: string;
        createdAt: Date;
        displayOrder: number;
        projectId: string;
        url: string;
        alt: string | null;
    }[];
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
        projectId: string;
        technologyId: string;
    })[];
} & {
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
})[]>;
export declare const getProjectBySlug: (slug: string) => import(".prisma/client").Prisma.Prisma__ProjectClient<({
    images: {
        id: string;
        createdAt: Date;
        displayOrder: number;
        projectId: string;
        url: string;
        alt: string | null;
    }[];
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
        projectId: string;
        technologyId: string;
    })[];
} & {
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
}) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
export declare const createProjectService: (input: CreateProjectInput) => Promise<{
    images: {
        id: string;
        createdAt: Date;
        displayOrder: number;
        projectId: string;
        url: string;
        alt: string | null;
    }[];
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
        projectId: string;
        technologyId: string;
    })[];
} & {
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
}>;
export declare const updateProjectService: (id: string, input: UpdateProjectInput) => Promise<{
    images: {
        id: string;
        createdAt: Date;
        displayOrder: number;
        projectId: string;
        url: string;
        alt: string | null;
    }[];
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
        projectId: string;
        technologyId: string;
    })[];
} & {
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
}>;
export declare const deleteProjectService: (id: string) => import(".prisma/client").Prisma.Prisma__ProjectClient<{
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
}, never, import("@prisma/client/runtime/library").DefaultArgs>;
//# sourceMappingURL=service.d.ts.map