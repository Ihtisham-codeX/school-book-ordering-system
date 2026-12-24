import { Router } from 'express';
import { CartSummaryRequestSchema } from '@the-providers/shared';
import { validateBody } from '../../middleware/validate.js';

/**
 * Cart calculation routes.
 * TODO(US-08 – Sauban): Fetch authoritative `price_pkr` from SQLite and compute
 * integer PKR `lineTotal` and `grandTotal` without floating-point math.
 */
export function createCartRouter(): Router {
  const router = Router();

  router.post('/summary', validateBody(CartSummaryRequestSchema), (_req, res) => {
    res.status(501).json({
      error: 'POST /api/cart/summary is scaffolded and pending US-08 implementation.',
      code: 'NOT_IMPLEMENTED',
    });
  });

  return router;
}
