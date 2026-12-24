import type { NextFunction, Request, Response } from 'express';
import type { ApiErrorResponse } from '@the-providers/shared';
import { AppError } from './validate.js';
import { env } from '../config/env.js';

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

  if (env.NODE_ENV !== 'production') {
    console.error('Unhandled error:', err);
  } else {
    console.error('Unhandled error:', (err as Error)?.message ?? 'Unknown error');
  }

  const body: ApiErrorResponse = {
    error: 'Internal server error',
    code: 'INTERNAL_ERROR',
  };
  res.status(500).json(body);
}
