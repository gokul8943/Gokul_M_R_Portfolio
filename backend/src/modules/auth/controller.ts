import { Request, Response } from 'express';
import {
  authenticateAdmin,
  refreshAccessToken,
  logoutAdmin,
} from './service';
import type { LoginInput } from './types';
import { env } from '../../config/env';

const isProduction = process.env.NODE_ENV === 'production';

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: 'lax' as const,
  path: '/',
};

const accessTokenCookieOptions = {
  ...cookieOptions,
  maxAge: 15 * 60 * 1000, // 15 minutes
};

const refreshTokenCookieOptions = {
  ...cookieOptions,
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

export const login = async (req: Request, res: Response): Promise<void> => {
  const input = req.body as LoginInput;

  const tokens = await authenticateAdmin(input);

  res.cookie('accessToken', tokens.accessToken, accessTokenCookieOptions);
  res.cookie('refreshToken', tokens.refreshToken, refreshTokenCookieOptions);

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      user: { email: input.email },
    },
  });
};

export const refresh = async (req: Request, res: Response): Promise<void> => {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) {
    res.status(401).json({
      success: false,
      error: 'Refresh token not found',
      code: 'TOKEN_MISSING',
    });
    return;
  }

  const tokens = await refreshAccessToken(refreshToken);

  res.cookie('accessToken', tokens.accessToken, accessTokenCookieOptions);
  res.cookie('refreshToken', tokens.refreshToken, refreshTokenCookieOptions);

  res.json({
    success: true,
    message: 'Token refreshed',
  });
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  const refreshToken = req.cookies?.refreshToken;

  await logoutAdmin(refreshToken);

  res.clearCookie('accessToken', { path: '/', ...(isProduction ? { secure: true } : {}) });
  res.clearCookie('refreshToken', { path: '/', ...(isProduction ? { secure: true } : {}) });

  res.json({
    success: true,
    message: 'Logged out successfully',
  });
};

export const me = async (req: Request, res: Response): Promise<void> => {
  const adminId = (req as any).admin?.id;
  const email = (req as any).admin?.email;

  res.json({
    success: true,
    data: {
      id: adminId,
      email,
    },
  });
};
