import { Router } from 'express';
import {
  createTechnology,
  updateTechnology,
  deleteTechnology,
} from './controller';
import { authenticate } from '../../middleware/auth';
import { validateBody, validateParams } from '../../middleware/validation';
import {
  createTechnologySchema,
  updateTechnologySchema,
  technologyIdSchema,
} from './validation';

const router = Router();

// Admin routes (require authentication)
router.post('/', authenticate, validateBody(createTechnologySchema), createTechnology);
router.patch('/:id', authenticate, validateParams(technologyIdSchema), validateBody(updateTechnologySchema), updateTechnology);
router.delete('/:id', authenticate, validateParams(technologyIdSchema), deleteTechnology);

export default router;
