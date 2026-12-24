import { Router } from 'express';
import type { ContactConfig } from '@the-providers/shared';
import { env } from '../../config/env.js';

export function createContactRouter(): Router {
  const router = Router();

  router.get('/contact', (_req, res) => {
    const payload: ContactConfig = {
      storeName: env.STORE_NAME,
      whatsapp: env.STORE_WHATSAPP,
      phone: env.STORE_PHONE,
      email: env.STORE_EMAIL,
      city: env.STORE_CITY,
    };
    res.json(payload);
  });

  return router;
}
