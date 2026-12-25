import type Database from 'better-sqlite3';
import type { Book, BookQueryParams, FilterOptionsResponse } from '@the-providers/shared';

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

  findAll(query: BookQueryParams = {}): Book[] {
    const sort = {
      price_asc: 'price_pkr ASC',
      price_desc: 'price_pkr DESC',
      title_asc: 'title COLLATE NOCASE ASC',
      title_desc: 'title COLLATE NOCASE DESC',
    };
    const order = query.sort ? sort[query.sort] + ', id' : 'id';
    const rows = this.db
      .prepare(
        `
      SELECT * FROM books
      WHERE instr(lower(title), lower(@q)) > 0
        AND (@publisher = '' OR publisher = @publisher)
        AND (@grade = '' OR class_grade = @grade)
        AND (@category = '' OR category = @category)
      ORDER BY ${order}
    `
      )
      .all({
        q: query.q ?? '',
        publisher: query.publisher ?? '',
        grade: query.class ?? '',
        category: query.category ?? '',
      }) as BookRow[];
    return rows.map(mapBookRow);
  }

  filters(): FilterOptionsResponse {
    const distinct = (column: 'publisher' | 'class_grade' | 'category') =>
      this.db
        .prepare(`SELECT DISTINCT ${column} FROM books ORDER BY ${column} COLLATE NOCASE`)
        .pluck()
        .all() as string[];
    return {
      publishers: distinct('publisher'),
      classes: distinct('class_grade').sort((a, b) => a.localeCompare(b, 'en', { numeric: true })),
      categories: distinct('category'),
    };
  }

  findById(id: string): Book | null {
    const row = this.db
      .prepare(
        `SELECT id, title, author, publisher, edition, class_grade, category, price_pkr, cover_url, description
         FROM books
         WHERE id = ?`
      )
      .get(id) as BookRow | undefined;
    return row ? mapBookRow(row) : null;
  }

  findByIds(ids: string[]): Book[] {
    if (!ids.length) return [];
    const rows = this.db
      .prepare(`SELECT * FROM books WHERE id IN (${ids.map(() => '?').join(',')})`)
      .all(...ids) as BookRow[];
    return rows.map(mapBookRow);
  }
}
