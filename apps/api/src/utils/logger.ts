import type { Request, Response, NextFunction } from 'express';

/**
 * Structured request logger.
 * Strictly avoids logging request bodies, query strings with PII, or customer data (SRS §4).
 */
export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now();
  res.on('finish', () => {
    const durationMs = Date.now() - start;
    console.info(`${req.method} ${req.path} ${res.statusCode} ${durationMs}ms`);
  });
  next();
}
