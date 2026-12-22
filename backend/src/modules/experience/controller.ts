import { Request, Response } from 'express';
import {
  getExperience,
  getExperienceById,
  createExperienceService,
  updateExperienceService,
  deleteExperienceService,
} from './service';

export const listExperience = async (req: Request, res: Response): Promise<void> => {
  const query = {
    page: req.query.page ? Number(req.query.page) : 1,
    limit: req.query.limit ? Number(req.query.limit) : 20,
    sortBy: req.query.sortBy as string || 'startDate',
    sortOrder: (req.query.sortOrder as string) || 'desc',
    isVisible: req.query.isVisible !== undefined ? req.query.isVisible === 'true' : undefined,
    search: req.query.search as string || undefined,
  };

  const isAdmin = req.query.admin === 'true';

  const result = await getExperience(query, isAdmin);

  res.json({
    success: true,
    data: result.experience,
    meta: {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: Math.ceil(result.total / result.limit),
    },
  });
};

export const createExperience = async (req: Request, res: Response): Promise<void> => {
  const experience = await createExperienceService(req.body);

  res.status(201).json({
    success: true,
    message: 'Experience created successfully',
    data: experience,
  });
};

export const updateExperience = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  const experience = await updateExperienceService(id, req.body);

  res.json({
    success: true,
    message: 'Experience updated successfully',
    data: experience,
  });
};

export const deleteExperience = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  await deleteExperienceService(id);

  res.json({
    success: true,
    message: 'Experience deleted successfully',
  });
};
