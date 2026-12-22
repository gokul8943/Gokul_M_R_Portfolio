import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodTypeAny } from 'zod';
export declare const validateBody: (schema: ZodTypeAny, source?: "body" | "query") => (req: Request, res: Response, next: NextFunction) => void;
export declare const validateParams: (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=validation.d.ts.map