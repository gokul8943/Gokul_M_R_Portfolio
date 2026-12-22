"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controller_1 = require("./controller");
const validation_1 = require("../../middleware/validation");
const validation_2 = require("./validation");
const router = (0, express_1.Router)();
// Public route
router.get('/', (0, validation_1.validateBody)(validation_2.querySchema, 'query'), controller_1.listTechnologies);
exports.default = router;
//# sourceMappingURL=routes.js.map