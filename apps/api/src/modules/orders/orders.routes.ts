import { Router } from 'express';
import { validateBody } from '../../middleware/validate.js';

import type Database from 'better-sqlite3';
import { summarize } from '../cart/summary.js';
import { env } from '../../config/env.js';
import {
  WhatsAppOrderRequestSchema,
  ORDER_NOTICES,
  type WhatsAppOrderRequest,
  type WhatsAppOrderResponse,
} from '@the-providers/shared';

export function createOrdersRouter(getDatabase: () => Database.Database): Router {
  const router = Router();

  router.post('/whatsapp', validateBody(WhatsAppOrderRequestSchema), (req, res) => {
    const { customer, items }: WhatsAppOrderRequest = req.body;
    const summary = summarize(getDatabase(), items, true);
    const message = [
      'Book order for ' + env.STORE_NAME,
      'Name: ' + customer.name,
      'Phone: ' + customer.phone,
      'Delivery address: ' + customer.address,
      '',
      ...summary.items.map(
        (line) =>
          `${line.title} (${line.bookId}) — ${line.quantity} x Rs ${line.unitPrice} = Rs ${line.lineTotal}`
      ),
      `Grand total: Rs ${summary.grandTotal}`,
      '',
      ORDER_NOTICES.PRICE_DISCLAIMER,
      ORDER_NOTICES.ADVANCE_PAYMENT,
    ].join('\n');
    const whatsappNumber = env.STORE_WHATSAPP;
    const result: WhatsAppOrderResponse = {
      grandTotal: summary.grandTotal,
      message,
      whatsappNumber,
      whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
    };
    res.set('Cache-Control', 'no-store').json(result);
  });

  return router;
}
