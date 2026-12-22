"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controller_1 = require("./controller");
const auth_1 = require("../../middleware/auth");
const validation_1 = require("../../middleware/validation");
const validation_2 = require("./validation");
const router = (0, express_1.Router)();
// Admin routes (require authentication)
router.get('/:id', auth_1.authenticate, (0, validation_1.validateParams)(validation_2.projectIdSchema), controller_1.getProjectById);
router.post('/', auth_1.authenticate, (0, validation_1.validateBody)(validation_2.createProjectSchema), controller_1.createProject);
router.patch('/:id', auth_1.authenticate, (0, validation_1.validateParams)(validation_2.projectIdSchema), (0, validation_1.validateBody)(validation_2.updateProjectSchema), controller_1.updateProject);
router.delete('/:id', auth_1.authenticate, (0, validation_1.validateParams)(validation_2.projectIdSchema), controller_1.deleteProject);
exports.default = router;
//# sourceMappingURL=adminRoutes.js.map