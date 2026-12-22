import { Request, Response } from 'express';
import {
  getTechnologies,
  getTechnologyById,
  createTechnologyService,
  updateTechnologyService,
  deleteTechnologyService,
} from './service';

export const listTechnologies = async (req: Request, res: Response): Promise<void> => {
  const query = {
    page: req.query.page ? Number(req.query.page) : 1,
    limit: req.query.limit ? Number(req.query.limit) : 50,
    sortBy: req.query.sortBy as string || 'displayOrder',
    sortOrder: (req.query.sortOrder as string) || 'asc',
    category: req.query.category as string || undefined,
    isVisible: req.query.isVisible !== undefined ? req.query.isVisible === 'true' : undefined,
    search: req.query.search as string || undefined,
  };

  const isAdmin = req.query.admin === 'true';

  const result = await getTechnologies(query, isAdmin);

  res.json({
    success: true,
    data: result.technologies,
    meta: {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: Math.ceil(result.total / result.limit),
    },
  });
};

export const createTechnology = async (req: Request, res: Response): Promise<void> => {
  const technology = await createTechnologyService(req.body);

  res.status(201).json({
    success: true,
    message: 'Technology created successfully',
    data: technology,
  });
};

export const updateTechnology = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  const technology = await updateTechnologyService(id, req.body);

  res.json({
    success: true,
    message: 'Technology updated successfully',
    data: technology,
  });
};

export const deleteTechnology = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  await deleteTechnologyService(id);

  res.json({
    success: true,
    message: 'Technology deleted successfully',
  });
};
