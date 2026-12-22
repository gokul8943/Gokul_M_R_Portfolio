import { NextFunction, Response } from 'express';
import { ZodError } from 'zod';
import { AuthenticatedRequest } from './auth';

interface ErrorResponse extends Error {
  statusCode?: number;
  code?: string;
}

export const errorHandler = (
  err: ErrorResponse,
  _req: AuthenticatedRequest,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): Response => {
  const statusCode = err.statusCode || 500;

  // Zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      code: 'VALIDATION_ERROR',
      details: err.errors.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      })),
    });
  }

  // Prisma known errors
  if ((err as any).code === 'P2002') {
    return res.status(409).json({
      success: false,
      error: 'A record with this value already exists',
      code: 'DUPLICATE_RECORD',
    });
  }

  if ((err as any).code === 'P2025') {
    return res.status(404).json({
      success: false,
      error: 'Record not found',
      code: 'RECORD_NOT_FOUND',
    });
  }

  const isProduction = process.env.NODE_ENV === 'production';

  return res.status(statusCode).json({
    success: false,
    error: err.message || 'Internal server error',
    code: err.code || 'INTERNAL_SERVER_ERROR',
    ...(!isProduction && { stack: err.stack }),
  });
};
