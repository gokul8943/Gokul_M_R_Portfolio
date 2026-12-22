import { Router } from 'express';
import { listExperience } from './controller';
import { validateBody } from '../../middleware/validation';
import { querySchema } from './validation';

const router = Router();

// Public route
router.get('/', validateBody(querySchema, 'query'), listExperience);

export default router;
