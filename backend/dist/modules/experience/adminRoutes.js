"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controller_1 = require("./controller");
const auth_1 = require("../../middleware/auth");
const validation_1 = require("../../middleware/validation");
const validation_2 = require("./validation");
const router = (0, express_1.Router)();
// Admin routes (require authentication)
router.post('/', auth_1.authenticate, (0, validation_1.validateBody)(validation_2.createExperienceSchema), controller_1.createExperience);
router.patch('/:id', auth_1.authenticate, (0, validation_1.validateParams)(validation_2.experienceIdSchema), (0, validation_1.validateBody)(validation_2.updateExperienceSchema), controller_1.updateExperience);
router.delete('/:id', auth_1.authenticate, (0, validation_1.validateParams)(validation_2.experienceIdSchema), controller_1.deleteExperience);
exports.default = router;
//# sourceMappingURL=adminRoutes.js.map