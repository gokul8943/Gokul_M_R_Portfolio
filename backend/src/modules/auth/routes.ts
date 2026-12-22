import { Router } from 'express';
import {
  login,
  refresh,
  logout,
  me,
} from './controller';
import { authenticate } from '../../middleware/auth';
import { loginSchema } from './validation';

const router = Router();

// Validation middleware
const validateLogin = (req: any, res: any, next: any) => {
  try {
    loginSchema.parse(req.body);
    next();
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: 'Validation error',
      code: 'VALIDATION_ERROR',
      details: error.errors?.map((e: any) => ({
        field: e.path.join('.'),
        message: e.message,
      })) || [error.message],
    });
  }
};

router.post('/login', validateLogin, login);
router.post('/refresh', refresh);
router.post('/logout', authenticate, logout);
router.get('/me', authenticate, me);

export default router;
