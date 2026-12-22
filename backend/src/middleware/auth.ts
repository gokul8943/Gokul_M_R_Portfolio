import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { env } from '../config/env';
import { prisma } from '../config/prisma';

export interface AuthenticatedRequest extends Request {
  admin?: { id: string; email: string };
}

export const authenticate = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const token = req.cookies?.accessToken;

    if (!token) {
      res.status(401).json({
        success: false,
        error: 'Authentication required',
        code: 'AUTH_REQUIRED',
      });
      return;
    }

    let decoded: JwtPayload | string;

    try {
      decoded = jwt.verify(token, env.JWT_ACCESS_SECRET);
    } catch {
      res.status(401).json({
        success: false,
        error: 'Invalid or expired access token',
        code: 'TOKEN_INVALID',
      });
      return;
    }

    const adminId = (decoded as JwtPayload).adminId as string;

    const admin = await prisma.admin.findUnique({
      where: { id: adminId },
      select: { id: true, email: true },
    });

    if (!admin) {
      res.status(401).json({
        success: false,
        error: 'Admin not found',
        code: 'ADMIN_NOT_FOUND',
      });
      return;
    }

    req.admin = { id: admin.id, email: admin.email };
    next();
  } catch (error) {
    next(error);
  }
};
