import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { createDatabaseConnection } from '../src/database/connection.js';
import { initializeAndSeedDatabase } from '../src/database/seed.js';

describe('@the-providers/api catalogue & database integration', () => {
  let tmpDir: string;
  let dbPath: string;
  let db: ReturnType<typeof createDatabaseConnection>;
  let app: ReturnType<typeof createApp>;

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'theproviders-api-test-'));
    dbPath = path.join(tmpDir, 'test.db');
    const result = initializeAndSeedDatabase({ dbPath });
    expect(result.insertedCount).toBe(74);
    expect(result.pendingExcludedCount).toBe(1);
    db = createDatabaseConnection(dbPath, false);
    app = createApp(() => db);
  });

  afterAll(() => {
    db.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('GET /api/health confirms SQLite connection and seeded count', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.database).toBe('connected');
    expect(res.body.bookCount).toBe(74);
  });

  it('GET /api/books retrieves seeded catalogue without inStock field', async () => {
    const res = await request(app).get('/api/books');
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(74);
    expect(res.body.books[0]).toMatchObject({
      id: expect.any(String),
      title: expect.any(String),
      price: expect.any(Number),
    });
    expect(res.body.books[0]).not.toHaveProperty('inStock');
  });

  it('GET /api/config/contact returns public contact settings', async () => {
    const res = await request(app).get('/api/config/contact');
    expect(res.status).toBe(200);
    expect(res.body.city).toBe('Lahore');
  });

  it('combines literal title searches with all filters and honours sort options', async () => {
    const { body: options } = await request(app).get('/api/books/filters').expect(200);
    const {
      body: { books },
    } = await request(app).get('/api/books');
    const first = books[0];
    expect(options.publishers).toContain(first.publisher);
    expect(options.classes).toContain(first.class);
    expect(options.categories).toContain(first.category);
    const { body } = await request(app)
      .get('/api/books')
      .query({
        q: ' ' + first.title.toUpperCase().slice(0, 5) + ' ',
        publisher: first.publisher,
        class: first.class,
        category: first.category,
      })
      .expect(200);
    expect(body.books).toContainEqual(first);
    expect((await request(app).get('/api/books?q=%25')).body.count).toBe(0);
    await request(app).get('/api/books?sort=invalid').expect(400);
    for (const sort of ['price_asc', 'price_desc', 'title_asc', 'title_desc']) {
      const result = await request(app).get('/api/books').query({ sort }).expect(200);
      const values = result.body.books.map((b: { price: number; title: string }) =>
        sort.startsWith('price') ? b.price : b.title.toLowerCase()
      );
      const sorted = [...values].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
      expect(values).toEqual(sort.endsWith('desc') ? sorted.reverse() : sorted);
    }
  });

  it('recalculates cart and order amounts and encodes the message exactly once', async () => {
    const {
      body: {
        books: [book],
      },
    } = await request(app).get('/api/books');
    const items = [{ bookId: book.id, quantity: 2, unitPrice: 1 }];
    const customer = {
      name: 'Test Customer',
      phone: '+92 300 1234567',
      address: 'A & B #12, Lahore',
    };
    const summary = await request(app).post('/api/cart/summary').send({ items }).expect(200);
    expect(summary.body.grandTotal).toBe(book.price * 2);
    const { body } = await request(app)
      .post('/api/orders/whatsapp')
      .send({ items, customer })
      .expect(200)
      .expect('Cache-Control', 'no-store');
    expect(body.grandTotal).toBe(book.price * 2);
    const url = new URL(body.whatsappUrl);
    expect(url.origin + url.pathname).toBe('https://wa.me/' + body.whatsappNumber);
    expect(url.searchParams.get('text')).toBe(body.message);
    for (const part of [
      book.title,
      customer.name,
      customer.phone,
      customer.address,
      '2 x Rs ' + book.price,
      'Grand total: Rs ' + book.price * 2,
      'Advance payment',
    ])
      expect(body.message).toContain(part);
    for (const invalid of [
      { items: [] },
      { items: [...items, ...items] },
      { items: [{ bookId: 'unknown', quantity: 1 }] },
      { items, customer: { ...customer, phone: 'invalid' } },
    ]) {
      await request(app)
        .post('/api/orders/whatsapp')
        .send({ customer, ...invalid })
        .expect(400);
    }
  });
});
