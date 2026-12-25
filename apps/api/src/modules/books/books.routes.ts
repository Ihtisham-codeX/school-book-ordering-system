import { Router } from 'express';
import { BookQuerySchema } from '@the-providers/shared';
import type Database from 'better-sqlite3';
import { validateQuery } from '../../middleware/validate.js';
import { BooksRepository } from './books.repository.js';
import { BooksService } from './books.service.js';

export function createBooksRouter(getDatabase: () => Database.Database): Router {
  const router = Router();

  router.get('/', validateQuery(BookQuerySchema), (_req, res) => {
    const service = new BooksService(new BooksRepository(getDatabase()));
    res.json(service.getCatalogue(res.locals.query));
  });

  router.get('/filters', (_req, res) => {
    res.json(new BooksRepository(getDatabase()).filters());
  });

  // GET /api/books/:id — TODO(US-05 – Sauban)
  router.get('/:id', (_req, res) => {
    res.status(501).json({
      error: 'GET /api/books/:id is scaffolded and pending US-05 implementation.',
      code: 'NOT_IMPLEMENTED',
    });
  });

  return router;
}
