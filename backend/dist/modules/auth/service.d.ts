import type { LoginInput, TokenPayload, AuthTokens } from './types';
export declare const generateTokens: (payload: TokenPayload) => AuthTokens;
export declare const authenticateAdmin: (input: LoginInput) => Promise<AuthTokens>;
export declare const refreshAccessToken: (refreshToken: string) => Promise<AuthTokens>;
export declare const logoutAdmin: (refreshToken?: string) => Promise<void>;
export declare const hashPassword: (password: string) => Promise<string>;
//# sourceMappingURL=service.d.ts.map