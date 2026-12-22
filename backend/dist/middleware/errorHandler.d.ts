import { NextFunction, Response } from 'express';
import { AuthenticatedRequest } from './auth';
interface ErrorResponse extends Error {
    statusCode?: number;
    code?: string;
}
export declare const errorHandler: (err: ErrorResponse, _req: AuthenticatedRequest, res: Response, _next: NextFunction) => Response;
export {};
//# sourceMappingURL=errorHandler.d.ts.map