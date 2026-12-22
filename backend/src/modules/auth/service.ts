import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env';
import {
  findAdminByEmail,
  createRefreshToken,
  findRefreshToken,
  revokeRefreshToken,
  revokeAllRefreshTokensForAdmin,
  deleteExpiredRefreshTokens,
} from './repository';
import type { LoginInput, TokenPayload, AuthTokens } from './types';

const ACCESS_TOKEN_TTL = env.JWT_ACCESS_EXPIRATION as jwt.SignOptions['expiresIn'];
const REFRESH_TOKEN_TTL = env.JWT_REFRESH_EXPIRATION as jwt.SignOptions['expiresIn'];

export const generateTokens = (payload: TokenPayload): AuthTokens => {
  const accessToken = jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: ACCESS_TOKEN_TTL,
    subject: payload.adminId,
  });

  const refreshToken = jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    expiresIn: REFRESH_TOKEN_TTL,
    subject: payload.adminId,
  });

  return { accessToken, refreshToken };
};

export const authenticateAdmin = async (input: LoginInput): Promise<AuthTokens> => {
  const admin = await findAdminByEmail(input.email);

  if (!admin) {
    const error: any = new Error('Invalid email or password');
    error.statusCode = 401;
    error.code = 'INVALID_CREDENTIALS';
    throw error;
  }

  const isPasswordValid = await bcrypt.compare(input.password, admin.passwordHash);

  if (!isPasswordValid) {
    const error: any = new Error('Invalid email or password');
    error.statusCode = 401;
    error.code = 'INVALID_CREDENTIALS';
    throw error;
  }

  const payload: TokenPayload = {
    adminId: admin.id,
    email: admin.email,
  };

  const tokens = generateTokens(payload);

  // Persist refresh token
  const refreshTokenExpiry = new Date();
  refreshTokenExpiry.setDate(refreshTokenExpiry.getDate() + 7);

  await createRefreshToken({
    token: tokens.refreshToken,
    adminId: admin.id,
    expiresAt: refreshTokenExpiry,
  });

  return tokens;
};

export const refreshAccessToken = async (
  refreshToken: string,
): Promise<AuthTokens> => {
  const stored = await findRefreshToken(refreshToken);

  if (!stored || stored.revokedAt !== null) {
    const error: any = new Error('Invalid or revoked refresh token');
    error.statusCode = 401;
    error.code = 'TOKEN_INVALID';
    throw error;
  }

  if (stored.expiresAt < new Date()) {
    const error: any = new Error('Refresh token expired');
    error.statusCode = 401;
    error.code = 'TOKEN_EXPIRED';
    throw error;
  }

  // Verify JWT signature
  try {
    jwt.verify(refreshToken, env.JWT_REFRESH_SECRET);
  } catch {
    const error: any = new Error('Invalid refresh token');
    error.statusCode = 401;
    error.code = 'TOKEN_INVALID';
    throw error;
  }

  // Rotate: revoke old, create new
  await revokeRefreshToken(refreshToken);

  const payload: TokenPayload = {
    adminId: stored.adminId,
    email: stored.admin.email,
  };

  const tokens = generateTokens(payload);

  const refreshTokenExpiry = new Date();
  refreshTokenExpiry.setDate(refreshTokenExpiry.getDate() + 7);

  await createRefreshToken({
    token: tokens.refreshToken,
    adminId: stored.adminId,
    expiresAt: refreshTokenExpiry,
  });

  // Clean up expired/revoked tokens periodically
  await deleteExpiredRefreshTokens();

  return tokens;
};

export const logoutAdmin = async (refreshToken?: string): Promise<void> => {
  if (refreshToken) {
    await revokeRefreshToken(refreshToken);
  }
};

export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, 12);
};
