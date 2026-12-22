"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const env_1 = require("./config/env");
const swagger_1 = require("./config/swagger");
const errorHandler_1 = require("./middleware/errorHandler");
const notFound_1 = require("./middleware/notFound");
const routes_1 = __importDefault(require("./modules/auth/routes"));
const routes_2 = __importDefault(require("./modules/projects/routes"));
const adminRoutes_1 = __importDefault(require("./modules/projects/adminRoutes"));
const routes_3 = __importDefault(require("./modules/technologies/routes"));
const adminRoutes_2 = __importDefault(require("./modules/technologies/adminRoutes"));
const routes_4 = __importDefault(require("./modules/experience/routes"));
const adminRoutes_3 = __importDefault(require("./modules/experience/adminRoutes"));
const app = (0, express_1.default)();
// Trust proxy (important for secure cookies behind load balancers)
app.set('trust proxy', 1);
// Security headers
app.use((0, helmet_1.default)({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
}));
// CORS with credentials for cookie-based auth
app.use((0, cors_1.default)({
    origin: env_1.env.CLIENT_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));
// Body parsing
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
// Cookie parsing
app.use((0, cookie_parser_1.default)());
// Swagger documentation
app.use('/api-docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.swaggerSpec));
// Health check
app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
// API routes
app.use('/api/v1/auth', routes_1.default);
app.use('/api/v1/projects', routes_2.default);
app.use('/api/v1/admin/projects', adminRoutes_1.default);
app.use('/api/v1/technologies', routes_3.default);
app.use('/api/v1/admin/technologies', adminRoutes_2.default);
app.use('/api/v1/experience', routes_4.default);
app.use('/api/v1/admin/experience', adminRoutes_3.default);
// 404 handler
app.use(notFound_1.notFound);
// Centralized error handler (must be last)
app.use(errorHandler_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map