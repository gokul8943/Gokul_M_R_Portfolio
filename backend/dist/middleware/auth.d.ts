import { Request, Response, NextFunction } from 'express';
export interface AuthenticatedRequest extends Request {
    admin?: {
        id: string;
        email: string;
    };
}
export declare const authenticate: (req: AuthenticatedRequest, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=auth.d.ts.map