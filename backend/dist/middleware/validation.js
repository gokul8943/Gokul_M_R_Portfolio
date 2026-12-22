"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateParams = exports.validateBody = void 0;
const validateBody = (schema, source = 'body') => {
    return (req, res, next) => {
        try {
            schema.parse(req[source]);
            next();
        }
        catch (error) {
            res.status(400).json({
                success: false,
                error: 'Validation error',
                code: 'VALIDATION_ERROR',
                details: error.errors?.map((e) => ({
                    field: e.path.join('.'),
                    message: e.message,
                })) || [error.message],
            });
        }
    };
};
exports.validateBody = validateBody;
const validateParams = (schema) => {
    return (req, res, next) => {
        try {
            schema.parse(req.params);
            next();
        }
        catch (error) {
            res.status(400).json({
                success: false,
                error: 'Validation error',
                code: 'VALIDATION_ERROR',
                details: error.errors?.map((e) => ({
                    field: e.path.join('.'),
                    message: e.message,
                })) || [error.message],
            });
        }
    };
};
exports.validateParams = validateParams;
//# sourceMappingURL=validation.js.map