"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controller_1 = require("./controller");
const validation_1 = require("../../middleware/validation");
const validation_2 = require("./validation");
const router = (0, express_1.Router)();
// Public routes
router.get('/', (0, validation_1.validateBody)(validation_2.querySchema, 'query'), controller_1.listProjects);
router.get('/featured', controller_1.getFeatured);
router.get('/:slug', controller_1.getProject);
exports.default = router;
//# sourceMappingURL=routes.js.map