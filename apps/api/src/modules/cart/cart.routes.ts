import { Router } from 'express';
import { CartSummaryRequestSchema } from '@the-providers/shared';
import { validateBody } from '../../middleware/validate.js';

import type Database from 'better-sqlite3';
import { summarize } from './summary.js';

export function createCartRouter(getDatabase: () => Database.Database): Router {
  const router = Router();

  router.post('/summary', validateBody(CartSummaryRequestSchema), (req, res) => {
    res.json(summarize(getDatabase(), req.body.items));
  });

  return router;
}
