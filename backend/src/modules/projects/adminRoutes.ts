import { Router } from 'express';
import {
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from './controller';
import { authenticate } from '../../middleware/auth';
import { validateBody, validateParams } from '../../middleware/validation';
import {
  createProjectSchema,
  updateProjectSchema,
  projectIdSchema,
} from './validation';

const router = Router();

// Admin routes (require authentication)
router.get('/:id', authenticate, validateParams(projectIdSchema), getProjectById);
router.post('/', authenticate, validateBody(createProjectSchema), createProject);
router.patch('/:id', authenticate, validateParams(projectIdSchema), validateBody(updateProjectSchema), updateProject);
router.delete('/:id', authenticate, validateParams(projectIdSchema), deleteProject);

export default router;
