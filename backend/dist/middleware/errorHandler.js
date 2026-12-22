"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const zod_1 = require("zod");
const errorHandler = (err, _req, res, 
// eslint-disable-next-line @typescript-eslint/no-unused-vars
_next) => {
    const statusCode = err.statusCode || 500;
    // Zod validation errors
    if (err instanceof zod_1.ZodError) {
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
    if (err.code === 'P2002') {
        return res.status(409).json({
            success: false,
            error: 'A record with this value already exists',
            code: 'DUPLICATE_RECORD',
        });
    }
    if (err.code === 'P2025') {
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
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandler.js.map