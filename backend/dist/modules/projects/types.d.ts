export interface CreateProjectInput {
    title: string;
    slug: string;
    shortDescription: string;
    fullDescription?: string;
    thumbnail?: string;
    githubUrl?: string;
    liveDemoUrl?: string;
    category?: string;
    featured?: boolean;
    published?: boolean;
    displayOrder?: number;
    technologyIds?: string[];
}
export interface UpdateProjectInput {
    title?: string;
    slug?: string;
    shortDescription?: string;
    fullDescription?: string;
    thumbnail?: string;
    githubUrl?: string;
    liveDemoUrl?: string;
    category?: string;
    featured?: boolean;
    published?: boolean;
    displayOrder?: number;
    technologyIds?: string[];
}
export interface ProjectQuery {
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    featured?: boolean;
    published?: boolean;
    category?: string;
    search?: string;
}
//# sourceMappingURL=types.d.ts.map