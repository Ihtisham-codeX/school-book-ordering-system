import { Router } from 'express';
import { WhatsAppOrderRequestSchema } from '@the-providers/shared';
import { validateBody } from '../../middleware/validate.js';

/**
 * WhatsApp order preparation routes.
 * TODO(US-11 – Sauban): Validate cart items against SQLite prices, format structured
 * WhatsApp order message, and return `https://wa.me/<number>?text=...`.
 * PRIVACY RULE (SRS §4): Never log or persist customer name, phone, or address.
 */
export function createOrdersRouter(): Router {
  const router = Router();

  router.post('/whatsapp', validateBody(WhatsAppOrderRequestSchema), (_req, res) => {
    res.status(501).json({
      error: 'POST /api/orders/whatsapp is scaffolded and pending US-11 implementation.',
      code: 'NOT_IMPLEMENTED',
    });
  });

  return router;
}
