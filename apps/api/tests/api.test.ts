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

  it('GET /api/books/:id returns book details, handles missing optional fields, 404 and 400', async () => {
    const res = await request(app).get('/api/books/ks-isl-1').expect(200);
    expect(res.body).toEqual({
      id: 'ks-isl-1',
      title: 'نور اسلامیات جماعت اول',
      author: 'Editorial Board',
      publisher: "Kingstone Publisher's",
      edition: null,
      class: '1',
      category: 'Islamiat',
      price: 395,
      coverUrl: null,
      description: null,
    });
    expect(res.body).not.toHaveProperty('inStock');

    const notFound = await request(app).get('/api/books/non-existent-book').expect(404);
    expect(notFound.body.code).toBe('BOOK_NOT_FOUND');

    const malformed = await request(app).get('/api/books/INVALID_ID!').expect(400);
    expect(malformed.body.code).toBe('VALIDATION_ERROR');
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
      { items: [{ bookId: book.id, quantity: -1 }] },
      { items: [{ bookId: book.id, quantity: 1.5 }] },
      { items: [{ bookId: book.id, quantity: 100 }] },
      { items, customer: { ...customer, name: '' } },
      { items, customer: { ...customer, phone: 'invalid' } },
      { items, customer: { ...customer, address: '' } },
    ]) {
      await request(app)
        .post('/api/orders/whatsapp')
        .send({ customer, ...invalid })
        .expect(400);
    }
  });

  it('handles empty/multi-item/unknown carts and Unicode Urdu titles in WhatsApp orders', async () => {
    const emptySummary = await request(app).post('/api/cart/summary').send({ items: [] }).expect(200);
    expect(emptySummary.body).toEqual({ items: [], grandTotal: 0 });

    const multiSummary = await request(app)
      .post('/api/cart/summary')
      .send({
        items: [
          { bookId: 'aq-haf-01', quantity: 2 },
          { bookId: 'aq-hc-01', quantity: 1 },
          { bookId: 'non-existent', quantity: 3 },
        ],
      })
      .expect(200);
    expect(multiSummary.body.items).toHaveLength(2);
    expect(multiSummary.body.grandTotal).toBe(400 * 2 + 400);

    const urduOrder = await request(app)
      .post('/api/orders/whatsapp')
      .send({
        customer: { name: 'Ali Khan', phone: '03001234567', address: 'Johar Town, Lahore' },
        items: [{ bookId: 'aq-haf-01', quantity: 1 }],
      })
      .expect(200);
    expect(urduOrder.body.message).toContain('حی علی الفلاح (اول)');
    expect(new URL(urduOrder.body.whatsappUrl).searchParams.get('text')).toBe(
      urduOrder.body.message
    );
  });
});
