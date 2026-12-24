import type Database from 'better-sqlite3';
import type { Book } from '@the-providers/shared';

interface BookRow {
  id: string;
  title: string;
  author: string;
  publisher: string;
  edition: string | null;
  class_grade: string;
  category: string;
  price_pkr: number;
  cover_url: string | null;
  description: string | null;
}

function mapBookRow(row: BookRow): Book {
  return {
    id: row.id,
    title: row.title,
    author: row.author,
    publisher: row.publisher,
    edition: row.edition,
    class: row.class_grade,
    category: row.category,
    price: row.price_pkr,
    coverUrl: row.cover_url,
    description: row.description,
  };
}

export class BooksRepository {
  constructor(private readonly db: Database.Database) {}

  countAll(): number {
    const row = this.db.prepare('SELECT COUNT(*) AS count FROM books').get() as { count: number };
    return row.count;
  }

  /**
   * Basic catalogue retrieval for initial scaffold verification.
   * TODO(US-02, US-03, US-04 – Sauban & Nashra): Add parameterized WHERE clauses for
   * `q`, `publisher`, `class`, `category` and whitelisted `ORDER BY` sorting (see database/sample_queries.sql).
   */
  findAll(): Book[] {
    const rows = this.db
      .prepare(
        `SELECT id, title, author, publisher, edition, class_grade, category, price_pkr, cover_url, description
         FROM books
         ORDER BY id ASC`
      )
      .all() as BookRow[];
    return rows.map(mapBookRow);
  }
}
