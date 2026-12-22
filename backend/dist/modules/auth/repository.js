"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteExpiredRefreshTokens = exports.revokeAllRefreshTokensForAdmin = exports.revokeRefreshToken = exports.findRefreshToken = exports.createRefreshToken = exports.findAdminByEmail = void 0;
const prisma_1 = require("../../config/prisma");
const findAdminByEmail = (email) => {
    return prisma_1.prisma.admin.findUnique({
        where: { email },
    });
};
exports.findAdminByEmail = findAdminByEmail;
const createRefreshToken = (data) => {
    return prisma_1.prisma.refreshToken.create({
        data,
    });
};
exports.createRefreshToken = createRefreshToken;
const findRefreshToken = (token) => {
    return prisma_1.prisma.refreshToken.findUnique({
        where: { token },
        include: { admin: true },
    });
};
exports.findRefreshToken = findRefreshToken;
const revokeRefreshToken = (token) => {
    return prisma_1.prisma.refreshToken.update({
        where: { token },
        data: { revokedAt: new Date() },
    });
};
exports.revokeRefreshToken = revokeRefreshToken;
const revokeAllRefreshTokensForAdmin = (adminId) => {
    return prisma_1.prisma.refreshToken.updateMany({
        where: { adminId, revokedAt: null },
        data: { revokedAt: new Date() },
    });
};
exports.revokeAllRefreshTokensForAdmin = revokeAllRefreshTokensForAdmin;
const deleteExpiredRefreshTokens = () => {
    return prisma_1.prisma.refreshToken.deleteMany({
        where: {
            OR: [
                { expiresAt: { lt: new Date() } },
                { revokedAt: { not: null } },
            ],
        },
    });
};
exports.deleteExpiredRefreshTokens = deleteExpiredRefreshTokens;
//# sourceMappingURL=repository.js.map