import { Prisma } from '@prisma/client';
import type { ProjectQuery } from './validation';
export declare const findAllProjects: (query: ProjectQuery, adminMode?: boolean) => Promise<{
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
export declare const findProjectById: (id: string) => Prisma.Prisma__ProjectClient<({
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
export declare const findProjectBySlug: (slug: string) => Prisma.Prisma__ProjectClient<({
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
export declare const createProject: (data: Prisma.ProjectCreateInput) => Prisma.Prisma__ProjectClient<{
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
}, never, import("@prisma/client/runtime/library").DefaultArgs>;
export declare const updateProject: (id: string, data: Prisma.ProjectUpdateInput) => Prisma.Prisma__ProjectClient<{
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
}, never, import("@prisma/client/runtime/library").DefaultArgs>;
export declare const deleteProject: (id: string) => Prisma.Prisma__ProjectClient<{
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
export declare const findFeaturedProjects: () => Prisma.PrismaPromise<({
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
//# sourceMappingURL=repository.d.ts.map