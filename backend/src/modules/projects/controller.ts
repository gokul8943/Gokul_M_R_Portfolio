import { Request, Response } from 'express';
import {
  getProjects,
  getFeaturedProjects,
  getProjectBySlug,
  createProjectService,
  updateProjectService,
  deleteProjectService,
} from './service';
import { findProjectById } from './repository';

export const listProjects = async (req: Request, res: Response): Promise<void> => {
  const query = {
    page: req.query.page ? Number(req.query.page) : 1,
    limit: req.query.limit ? Number(req.query.limit) : 20,
    sortBy: req.query.sortBy as string || 'displayOrder',
    sortOrder: (req.query.sortOrder as string) || 'asc',
    featured: req.query.featured !== undefined ? req.query.featured === 'true' : undefined,
    published: req.query.published !== undefined ? req.query.published === 'true' : undefined,
    category: req.query.category as string || undefined,
    search: req.query.search as string || undefined,
  };

  const isAdmin = req.query.admin === 'true';

  const result = await getProjects(query, isAdmin);

  res.json({
    success: true,
    data: result.projects,
    meta: {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: Math.ceil(result.total / result.limit),
    },
  });
};

export const getFeatured = async (_req: Request, res: Response): Promise<void> => {
  const projects = await getFeaturedProjects();

  res.json({
    success: true,
    data: projects,
  });
};

export const getProject = async (req: Request, res: Response): Promise<void> => {
  const { slug } = req.params;

  const project = await getProjectBySlug(slug);

  if (!project) {
    res.status(404).json({
      success: false,
      error: 'Project not found',
      code: 'PROJECT_NOT_FOUND',
    });
    return;
  }

  res.json({
    success: true,
    data: project,
  });
};

export const getProjectById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  const project = await findProjectById(id);

  if (!project) {
    res.status(404).json({
      success: false,
      error: 'Project not found',
      code: 'PROJECT_NOT_FOUND',
    });
    return;
  }

  res.json({
    success: true,
    data: project,
  });
};

export const createProject = async (req: Request, res: Response): Promise<void> => {
  const project = await createProjectService(req.body);

  res.status(201).json({
    success: true,
    message: 'Project created successfully',
    data: project,
  });
};

export const updateProject = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  const project = await updateProjectService(id, req.body);

  res.json({
    success: true,
    message: 'Project updated successfully',
    data: project,
  });
};

export const deleteProject = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  await deleteProjectService(id);

  res.json({
    success: true,
    message: 'Project deleted successfully',
  });
};
