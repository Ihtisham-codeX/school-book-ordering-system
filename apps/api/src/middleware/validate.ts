import type { NextFunction, Request, Response } from 'express';
import type { ZodTypeAny } from 'zod';
import type { ApiErrorResponse } from '@the-providers/shared';

export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function validateQuery(schema: ZodTypeAny) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      const payload: ApiErrorResponse = {
        error: 'Invalid query parameters',
        code: 'VALIDATION_ERROR',
        details: result.error.issues.map((issue) => ({
          field: issue.path.join('.') || 'query',
          message: issue.message,
        })),
      };
      res.status(400).json(payload);
      return;
    }
    res.locals.query = result.data;
    next();
  };
}

export function validateBody(schema: ZodTypeAny) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const payload: ApiErrorResponse = {
        error: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: result.error.issues.map((issue) => ({
          field: issue.path.join('.') || 'body',
          message: issue.message,
        })),
      };
      res.status(400).json(payload);
      return;
    }
    req.body = result.data;
    next();
  };
}

export function validateParams(schema: ZodTypeAny) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.params);
    if (!result.success) {
      const payload: ApiErrorResponse = {
        error: 'Invalid path parameters',
        code: 'VALIDATION_ERROR',
        details: result.error.issues.map((issue) => ({
          field: issue.path.join('.') || 'params',
          message: issue.message,
        })),
      };
      res.status(400).json(payload);
      return;
    }
    req.params = result.data as Record<string, string>;
    next();
  };
}
