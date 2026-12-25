import type { NextFunction, Request, Response } from 'express';
import type { ApiErrorResponse } from '@the-providers/shared';
import { AppError } from './validate.js';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    const body: ApiErrorResponse = {
      error: err.message,
      code: err.code,
    };
    res.status(err.statusCode).json(body);
    return;
  }

  // JSON parser errors can carry the raw customer request body.
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({ error: 'Invalid JSON', code: 'VALIDATION_ERROR' });
    return;
  }
  console.error('Unhandled error:', err instanceof Error ? err.name : 'Unknown error');

  const body: ApiErrorResponse = {
    error: 'Internal server error',
    code: 'INTERNAL_ERROR',
  };
  res.status(500).json(body);
}
