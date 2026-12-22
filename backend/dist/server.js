"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const env_1 = require("./config/env");
const PORT = parseInt(env_1.env.PORT, 10) || 5000;
const server = app_1.default.listen(PORT, () => {
    console.log(`🚀 Portfolio CMS Backend running on http://localhost:${PORT}`);
    console.log(`📊 Environment: ${env_1.env.NODE_ENV}`);
    console.log(`🔗 Client URL: ${env_1.env.CLIENT_URL}`);
});
// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received. Shutting down gracefully...');
    server.close(() => {
        console.log('Process terminated');
    });
});
process.on('SIGINT', () => {
    console.log('SIGINT received. Shutting down gracefully...');
    server.close(() => {
        console.log('Process terminated');
    });
});
exports.default = server;
//# sourceMappingURL=server.js.map