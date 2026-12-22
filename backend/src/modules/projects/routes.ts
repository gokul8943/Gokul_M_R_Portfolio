import { Router } from 'express';
import {
  listProjects,
  getFeatured,
  getProject,
} from './controller';
import { validateBody } from '../../middleware/validation';
import { querySchema } from './validation';

const router = Router();

// Public routes
router.get('/', validateBody(querySchema, 'query'), listProjects);
router.get('/featured', getFeatured);
router.get('/:slug', getProject);

export default router;
