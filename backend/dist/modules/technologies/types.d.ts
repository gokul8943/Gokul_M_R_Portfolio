export type TechnologyCategory = 'Frontend' | 'Backend' | 'Database' | 'DevOps' | 'Tools' | 'AI & Integration';
export interface CreateTechnologyInput {
    name: string;
    category: TechnologyCategory;
    icon?: string;
    experienceLevel?: string;
    displayOrder?: number;
    isVisible?: boolean;
}
export interface UpdateTechnologyInput {
    name?: string;
    category?: TechnologyCategory;
    icon?: string;
    experienceLevel?: string;
    displayOrder?: number;
    isVisible?: boolean;
}
export interface TechnologyQuery {
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    category?: string;
    isVisible?: boolean;
    search?: string;
}
//# sourceMappingURL=types.d.ts.map