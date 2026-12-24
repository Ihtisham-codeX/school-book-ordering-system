import { describe, expect, it } from 'vitest';
import {
  BookQuerySchema,
  BookSeedRecordSchema,
  WhatsAppOrderRequestSchema,
} from '../src/index.js';

describe('@the-providers/shared schemas', () => {
  it('validates valid catalogue query params', () => {
    const parsed = BookQuerySchema.parse({
      q: 'Computer',
      publisher: 'Aquiline Publications',
      sort: 'price_asc',
    });
    expect(parsed.sort).toBe('price_asc');
  });

  it('rejects negative or non-integer PKR prices in seed schema', () => {
    const neg = BookSeedRecordSchema.safeParse({
      id: 'test-1',
      title: 'Test',
      author: 'Editorial Board',
      publisher: 'Test Pub',
      class_grade: '1',
      category: 'Test',
      edition: null,
      isbn: null,
      price_pkr: -50,
      cover_url: null,
      description: null,
    });
    expect(neg.success).toBe(false);

    const floatPrice = BookSeedRecordSchema.safeParse({
      id: 'test-2',
      title: 'Test',
      author: 'Editorial Board',
      publisher: 'Test Pub',
      class_grade: '1',
      category: 'Test',
      edition: null,
      isbn: null,
      price_pkr: 99.5,
      cover_url: null,
      description: null,
    });
    expect(floatPrice.success).toBe(false);
  });

  it('blocks WhatsApp order with empty cart or missing customer fields', () => {
    const res = WhatsAppOrderRequestSchema.safeParse({
      customer: { name: '', phone: '', address: '' },
      items: [],
    });
    expect(res.success).toBe(false);
  });
});
