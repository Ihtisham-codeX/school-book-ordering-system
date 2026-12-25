import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type Database from 'better-sqlite3';
import type { HealthResponse } from '@the-providers/shared';
import { env, REPO_ROOT } from './config/env.js';
import { getDb } from './database/connection.js';
import { errorHandler } from './middleware/errorHandler.js';
import { applySecurityMiddleware } from './middleware/security.js';
import { BooksRepository } from './modules/books/books.repository.js';
import { createBooksRouter } from './modules/books/books.routes.js';
import { createCartRouter } from './modules/cart/cart.routes.js';
import { createContactRouter } from './modules/contact/contact.routes.js';
import { createOrdersRouter } from './modules/orders/orders.routes.js';
import { requestLogger } from './utils/logger.js';

export function createApp(getDatabase: () => Database.Database = getDb) {
  const app = express();

  applySecurityMiddleware(app);
  app.use(express.json({ limit: '64kb' }));
  app.use(requestLogger);

  app.get('/api/health', (_req, res) => {
    try {
      const repo = new BooksRepository(getDatabase());
      const bookCount = repo.countAll();
      const payload: HealthResponse = {
        status: 'ok',
        database: 'connected',
        bookCount,
        timestamp: new Date().toISOString(),
      };
      res.json(payload);
    } catch {
      const payload: HealthResponse = {
        status: 'degraded',
        database: 'error',
        bookCount: 0,
        timestamp: new Date().toISOString(),
      };
      res.status(503).json(payload);
    }
  });

  app.use('/api/books', createBooksRouter(getDatabase));
  app.use('/api/cart', createCartRouter(getDatabase));
  app.use('/api/orders', createOrdersRouter(getDatabase));
  app.use('/api/config', createContactRouter());

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found', code: 'NOT_FOUND' });
  });

  if (env.NODE_ENV === 'production') {
    const webDistDir = path.join(REPO_ROOT, 'apps', 'web', 'dist');
    if (fs.existsSync(webDistDir)) {
      app.use(express.static(webDistDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(webDistDir, 'index.html'));
      });
    }
  }

  app.use(errorHandler);
  return app;
}
