import { Router } from 'express';
import { BookIdParamSchema, BookQuerySchema } from '@the-providers/shared';
import type Database from 'better-sqlite3';
import { validateParams, validateQuery } from '../../middleware/validate.js';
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

  router.get('/:id', validateParams(BookIdParamSchema), (req, res) => {
    const service = new BooksService(new BooksRepository(getDatabase()));
    res.json(service.getBookById(String(req.params.id)));
  });

  return router;
}
