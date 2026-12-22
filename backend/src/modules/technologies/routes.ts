import { Router } from 'express';
import { listTechnologies } from './controller';
import { validateBody } from '../../middleware/validation';
import { querySchema } from './validation';

const router = Router();

// Public route
router.get('/', validateBody(querySchema, 'query'), listTechnologies);

export default router;
