import express, { Application, NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';
import { env } from './config/env';
import { swaggerSpec } from './config/swagger';
import { errorHandler } from './middleware/errorHandler';
import { notFound } from './middleware/notFound';
import authRoutes from './modules/auth/routes';
import projectRoutes from './modules/projects/routes';
import projectAdminRoutes from './modules/projects/adminRoutes';
import technologyRoutes from './modules/technologies/routes';
import technologyAdminRoutes from './modules/technologies/adminRoutes';
import experienceRoutes from './modules/experience/routes';
import experienceAdminRoutes from './modules/experience/adminRoutes';

const app: Application = express();

// Trust proxy (important for secure cookies behind load balancers)
app.set('trust proxy', 1);

// Security headers
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  }),
);

// CORS with credentials for cookie-based auth
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Cookie parsing
app.use(cookieParser());

// Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health check
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/projects', projectRoutes);
app.use('/api/v1/admin/projects', projectAdminRoutes);
app.use('/api/v1/technologies', technologyRoutes);
app.use('/api/v1/admin/technologies', technologyAdminRoutes);
app.use('/api/v1/experience', experienceRoutes);
app.use('/api/v1/admin/experience', experienceAdminRoutes);

// 404 handler
app.use(notFound);

// Centralized error handler (must be last)
app.use(errorHandler);

export default app;
