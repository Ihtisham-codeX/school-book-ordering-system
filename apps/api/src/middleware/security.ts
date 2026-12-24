import cors from 'cors';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import type { Express } from 'express';
import { env } from '../config/env.js';

export function applySecurityMiddleware(app: Express): void {
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com'],
          imgSrc: ["'self'", 'data:'],
          scriptSrc: ["'self'"],
        },
      },
      referrerPolicy: { policy: 'no-referrer' },
    })
  );

  if (env.NODE_ENV !== 'production') {
    const origins = env.CORS_ORIGIN.split(',')
      .map((o) => o.trim())
      .filter(Boolean);
    app.use(cors({ origin: origins }));
  }

  app.use(
    '/api',
    rateLimit({
      windowMs: 60 * 1000,
      max: 120,
      standardHeaders: true,
      legacyHeaders: false,
      message: {
        error: 'Too many requests. Please try again shortly.',
        code: 'RATE_LIMIT_EXCEEDED',
      },
    })
  );
}
