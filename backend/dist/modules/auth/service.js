"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashPassword = exports.logoutAdmin = exports.refreshAccessToken = exports.authenticateAdmin = exports.generateTokens = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../../config/env");
const repository_1 = require("./repository");
const ACCESS_TOKEN_TTL = env_1.env.JWT_ACCESS_EXPIRATION;
const REFRESH_TOKEN_TTL = env_1.env.JWT_REFRESH_EXPIRATION;
const generateTokens = (payload) => {
    const accessToken = jsonwebtoken_1.default.sign(payload, env_1.env.JWT_ACCESS_SECRET, {
        expiresIn: ACCESS_TOKEN_TTL,
        subject: payload.adminId,
    });
    const refreshToken = jsonwebtoken_1.default.sign(payload, env_1.env.JWT_REFRESH_SECRET, {
        expiresIn: REFRESH_TOKEN_TTL,
        subject: payload.adminId,
    });
    return { accessToken, refreshToken };
};
exports.generateTokens = generateTokens;
const authenticateAdmin = async (input) => {
    const admin = await (0, repository_1.findAdminByEmail)(input.email);
    if (!admin) {
        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        error.code = 'INVALID_CREDENTIALS';
        throw error;
    }
    const isPasswordValid = await bcryptjs_1.default.compare(input.password, admin.passwordHash);
    if (!isPasswordValid) {
        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        error.code = 'INVALID_CREDENTIALS';
        throw error;
    }
    const payload = {
        adminId: admin.id,
        email: admin.email,
    };
    const tokens = (0, exports.generateTokens)(payload);
    // Persist refresh token
    const refreshTokenExpiry = new Date();
    refreshTokenExpiry.setDate(refreshTokenExpiry.getDate() + 7);
    await (0, repository_1.createRefreshToken)({
        token: tokens.refreshToken,
        adminId: admin.id,
        expiresAt: refreshTokenExpiry,
    });
    return tokens;
};
exports.authenticateAdmin = authenticateAdmin;
const refreshAccessToken = async (refreshToken) => {
    const stored = await (0, repository_1.findRefreshToken)(refreshToken);
    if (!stored || stored.revokedAt !== null) {
        const error = new Error('Invalid or revoked refresh token');
        error.statusCode = 401;
        error.code = 'TOKEN_INVALID';
        throw error;
    }
    if (stored.expiresAt < new Date()) {
        const error = new Error('Refresh token expired');
        error.statusCode = 401;
        error.code = 'TOKEN_EXPIRED';
        throw error;
    }
    // Verify JWT signature
    try {
        jsonwebtoken_1.default.verify(refreshToken, env_1.env.JWT_REFRESH_SECRET);
    }
    catch {
        const error = new Error('Invalid refresh token');
        error.statusCode = 401;
        error.code = 'TOKEN_INVALID';
        throw error;
    }
    // Rotate: revoke old, create new
    await (0, repository_1.revokeRefreshToken)(refreshToken);
    const payload = {
        adminId: stored.adminId,
        email: stored.admin.email,
    };
    const tokens = (0, exports.generateTokens)(payload);
    const refreshTokenExpiry = new Date();
    refreshTokenExpiry.setDate(refreshTokenExpiry.getDate() + 7);
    await (0, repository_1.createRefreshToken)({
        token: tokens.refreshToken,
        adminId: stored.adminId,
        expiresAt: refreshTokenExpiry,
    });
    // Clean up expired/revoked tokens periodically
    await (0, repository_1.deleteExpiredRefreshTokens)();
    return tokens;
};
exports.refreshAccessToken = refreshAccessToken;
const logoutAdmin = async (refreshToken) => {
    if (refreshToken) {
        await (0, repository_1.revokeRefreshToken)(refreshToken);
    }
};
exports.logoutAdmin = logoutAdmin;
const hashPassword = async (password) => {
    return bcryptjs_1.default.hash(password, 12);
};
exports.hashPassword = hashPassword;
//# sourceMappingURL=service.js.map