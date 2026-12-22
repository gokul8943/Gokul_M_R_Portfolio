"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.me = exports.logout = exports.refresh = exports.login = void 0;
const service_1 = require("./service");
const isProduction = process.env.NODE_ENV === 'production';
const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
};
const accessTokenCookieOptions = {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000, // 15 minutes
};
const refreshTokenCookieOptions = {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};
const login = async (req, res) => {
    const input = req.body;
    const tokens = await (0, service_1.authenticateAdmin)(input);
    res.cookie('accessToken', tokens.accessToken, accessTokenCookieOptions);
    res.cookie('refreshToken', tokens.refreshToken, refreshTokenCookieOptions);
    res.json({
        success: true,
        message: 'Login successful',
        data: {
            user: { email: input.email },
        },
    });
};
exports.login = login;
const refresh = async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;
    if (!refreshToken) {
        res.status(401).json({
            success: false,
            error: 'Refresh token not found',
            code: 'TOKEN_MISSING',
        });
        return;
    }
    const tokens = await (0, service_1.refreshAccessToken)(refreshToken);
    res.cookie('accessToken', tokens.accessToken, accessTokenCookieOptions);
    res.cookie('refreshToken', tokens.refreshToken, refreshTokenCookieOptions);
    res.json({
        success: true,
        message: 'Token refreshed',
    });
};
exports.refresh = refresh;
const logout = async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;
    await (0, service_1.logoutAdmin)(refreshToken);
    res.clearCookie('accessToken', { path: '/', ...(isProduction ? { secure: true } : {}) });
    res.clearCookie('refreshToken', { path: '/', ...(isProduction ? { secure: true } : {}) });
    res.json({
        success: true,
        message: 'Logged out successfully',
    });
};
exports.logout = logout;
const me = async (req, res) => {
    const adminId = req.admin?.id;
    const email = req.admin?.email;
    res.json({
        success: true,
        data: {
            id: adminId,
            email,
        },
    });
};
exports.me = me;
//# sourceMappingURL=controller.js.map