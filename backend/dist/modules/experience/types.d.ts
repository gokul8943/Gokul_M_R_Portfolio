export type EmploymentType = 'Full-time' | 'Part-time' | 'Contract' | 'Freelance' | 'Internship';
export interface CreateExperienceInput {
    company: string;
    role: string;
    employmentType?: EmploymentType;
    location?: string;
    startDate: string;
    endDate?: string;
    isCurrent?: boolean;
    description?: string;
    responsibilities?: string[];
    achievements?: string[];
    displayOrder?: number;
    isVisible?: boolean;
    technologyIds?: string[];
}
export interface UpdateExperienceInput {
    company?: string;
    role?: string;
    employmentType?: EmploymentType;
    location?: string;
    startDate?: string;
    endDate?: string;
    isCurrent?: boolean;
    description?: string;
    responsibilities?: string[];
    achievements?: string[];
    displayOrder?: number;
    isVisible?: boolean;
    technologyIds?: string[];
}
export interface ExperienceQuery {
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    isVisible?: boolean;
    search?: string;
}
//# sourceMappingURL=types.d.ts.map