import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { createDatabaseConnection } from '../src/database/connection.js';
import { initializeAndSeedDatabase } from '../src/database/seed.js';

describe('@the-providers/api scaffold & database integration', () => {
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

  it('returns 501 for scaffolded pending endpoints and 400 on invalid cart body', async () => {
    const filtersRes = await request(app).get('/api/books/filters');
    expect(filtersRes.status).toBe(501);

    const badOrder = await request(app).post('/api/orders/whatsapp').send({ items: [] });
    expect(badOrder.status).toBe(400);
  });
});
