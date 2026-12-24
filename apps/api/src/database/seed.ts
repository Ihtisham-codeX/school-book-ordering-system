import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';
import {
  BookSeedRecordSchema,
  UNVERIFIED_AUTHOR_PLACEHOLDER,
} from '@the-providers/shared';
import { env, REPO_ROOT, resolveRepoPath } from '../config/env.js';

interface SeedPayload {
  metadata?: Record<string, unknown>;
  books: unknown[];
  pendingPriceConfirmation?: unknown[];
}

export interface SeedResult {
  dbPath: string;
  insertedCount: number;
  pendingExcludedCount: number;
  placeholderAuthorCount: number;
}

export function initializeAndSeedDatabase(options: {
  dbPath?: string;
  initOnly?: boolean;
  force?: boolean;
} = {}): SeedResult {
  const targetPath = resolveRepoPath(options.dbPath ?? env.DATABASE_PATH);
  const schemaPath = path.join(REPO_ROOT, 'database', 'schema.sql');
  const seedPath = path.join(REPO_ROOT, 'database', 'books.seed.json');

  if (!fs.existsSync(schemaPath)) {
    throw new Error(`Authoritative schema not found at ${schemaPath}`);
  }

  const isProd = env.NODE_ENV === 'production';
  const alreadyExists = fs.existsSync(targetPath);

  if (isProd && alreadyExists && !options.force) {
    throw new Error(
      `Refusing to overwrite existing production database at ${targetPath}. Pass --force if intentional.`
    );
  }

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  const db = new Database(targetPath);

  try {
    db.pragma('foreign_keys = ON');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    db.exec(schemaSql);

    if (options.initOnly) {
      return {
        dbPath: targetPath,
        insertedCount: 0,
        pendingExcludedCount: 0,
        placeholderAuthorCount: 0,
      };
    }

    if (!fs.existsSync(seedPath)) {
      throw new Error(`Seed file not found at ${seedPath}`);
    }

    const raw = JSON.parse(fs.readFileSync(seedPath, 'utf8')) as SeedPayload;
    if (!Array.isArray(raw.books)) {
      throw new Error('Invalid books.seed.json: missing `books` array');
    }

    const seenIds = new Set<string>();
    const validatedBooks = raw.books.map((record, index) => {
      const parsed = BookSeedRecordSchema.safeParse(record);
      if (!parsed.success) {
        throw new Error(
          `Invalid seed record at index ${index}: ${JSON.stringify(parsed.error.flatten().fieldErrors)}`
        );
      }
      if (seenIds.has(parsed.data.id)) {
        throw new Error(`Duplicate book id in seed file: ${parsed.data.id}`);
      }
      seenIds.add(parsed.data.id);
      return parsed.data;
    });

    const upsert = db.prepare(`
      INSERT INTO books (
        id, title, author, publisher, class_grade, category,
        edition, isbn, price_pkr, cover_url, description
      ) VALUES (
        @id, @title, @author, @publisher, @class_grade, @category,
        @edition, @isbn, @price_pkr, @cover_url, @description
      )
      ON CONFLICT(id) DO UPDATE SET
        title = excluded.title,
        author = excluded.author,
        publisher = excluded.publisher,
        class_grade = excluded.class_grade,
        category = excluded.category,
        edition = excluded.edition,
        isbn = excluded.isbn,
        price_pkr = excluded.price_pkr,
        cover_url = excluded.cover_url,
        description = excluded.description,
        updated_at = datetime('now')
    `);

    const runSeed = db.transaction(() => {
      for (const book of validatedBooks) {
        upsert.run(book);
      }
    });
    runSeed();

    const placeholderAuthorCount = validatedBooks.filter(
      (b) => b.author === UNVERIFIED_AUTHOR_PLACEHOLDER
    ).length;

    return {
      dbPath: targetPath,
      insertedCount: validatedBooks.length,
      pendingExcludedCount: Array.isArray(raw.pendingPriceConfirmation)
        ? raw.pendingPriceConfirmation.length
        : 0,
      placeholderAuthorCount,
    };
  } finally {
    db.close();
  }
}

const isCli =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isCli) {
  const args = new Set(process.argv.slice(2));
  try {
    const result = initializeAndSeedDatabase({
      initOnly: args.has('--init-only'),
      force: args.has('--force'),
    });
    console.log(
      `[db] SQLite ready at ${result.dbPath} | seeded=${result.insertedCount} | pendingPriceExcluded=${result.pendingExcludedCount}`
    );
    if (result.placeholderAuthorCount > 0) {
      console.warn(
        `[db] Note: ${result.placeholderAuthorCount} records use placeholder author "${UNVERIFIED_AUTHOR_PLACEHOLDER}" pending client confirmation (see database/DATA_GAPS.md).`
      );
    }
  } catch (err) {
    console.error('[db] Initialization/seeding failed:', (err as Error).message);
    process.exit(1);
  }
}
