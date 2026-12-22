import { prisma } from '../../config/prisma';

export const findAdminByEmail = (email: string) => {
  return prisma.admin.findUnique({
    where: { email },
  });
};

export const createRefreshToken = (data: {
  token: string;
  adminId: string;
  expiresAt: Date;
}) => {
  return prisma.refreshToken.create({
    data,
  });
};

export const findRefreshToken = (token: string) => {
  return prisma.refreshToken.findUnique({
    where: { token },
    include: { admin: true },
  });
};

export const revokeRefreshToken = (token: string) => {
  return prisma.refreshToken.update({
    where: { token },
    data: { revokedAt: new Date() },
  });
};

export const revokeAllRefreshTokensForAdmin = (adminId: string) => {
  return prisma.refreshToken.updateMany({
    where: { adminId, revokedAt: null },
    data: { revokedAt: new Date() },
  });
};

export const deleteExpiredRefreshTokens = () => {
  return prisma.refreshToken.deleteMany({
    where: {
      OR: [
        { expiresAt: { lt: new Date() } },
        { revokedAt: { not: null } },
      ],
    },
  });
};
