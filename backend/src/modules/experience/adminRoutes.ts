import { Router } from 'express';
import {
  createExperience,
  updateExperience,
  deleteExperience,
} from './controller';
import { authenticate } from '../../middleware/auth';
import { validateBody, validateParams } from '../../middleware/validation';
import {
  createExperienceSchema,
  updateExperienceSchema,
  experienceIdSchema,
} from './validation';

const router = Router();

// Admin routes (require authentication)
router.post('/', authenticate, validateBody(createExperienceSchema), createExperience);
router.patch('/:id', authenticate, validateParams(experienceIdSchema), validateBody(updateExperienceSchema), updateExperience);
router.delete('/:id', authenticate, validateParams(experienceIdSchema), deleteExperience);

export default router;
