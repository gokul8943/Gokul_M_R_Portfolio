"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controller_1 = require("./controller");
const auth_1 = require("../../middleware/auth");
const validation_1 = require("./validation");
const router = (0, express_1.Router)();
// Validation middleware
const validateLogin = (req, res, next) => {
    try {
        validation_1.loginSchema.parse(req.body);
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
router.post('/login', validateLogin, controller_1.login);
router.post('/refresh', controller_1.refresh);
router.post('/logout', auth_1.authenticate, controller_1.logout);
router.get('/me', auth_1.authenticate, controller_1.me);
exports.default = router;
//# sourceMappingURL=routes.js.map