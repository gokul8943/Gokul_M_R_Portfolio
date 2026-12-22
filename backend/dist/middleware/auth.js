"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../config/env");
const prisma_1 = require("../config/prisma");
const authenticate = async (req, res, next) => {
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
        let decoded;
        try {
            decoded = jsonwebtoken_1.default.verify(token, env_1.env.JWT_ACCESS_SECRET);
        }
        catch {
            res.status(401).json({
                success: false,
                error: 'Invalid or expired access token',
                code: 'TOKEN_INVALID',
            });
            return;
        }
        const adminId = decoded.adminId;
        const admin = await prisma_1.prisma.admin.findUnique({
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
    }
    catch (error) {
        next(error);
    }
};
exports.authenticate = authenticate;
//# sourceMappingURL=auth.js.map