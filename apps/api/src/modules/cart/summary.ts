import type { CartItemInput, CartSummaryResponse } from '@the-providers/shared';
import type Database from 'better-sqlite3';
import { AppError } from '../../middleware/validate.js';
import { BooksRepository } from '../books/books.repository.js';

export function summarize(
  db: Database.Database,
  items: CartItemInput[],
  requireAll = false
): CartSummaryResponse {
  const ids = items.map((item) => item.bookId);
  if (new Set(ids).size !== ids.length) {
    throw new AppError(400, 'DUPLICATE_BOOK', 'Each book must appear only once.');
  }
  const books = new BooksRepository(db).findByIds(ids);
  const lines = items.flatMap(({ bookId, quantity }) => {
    const book = books.find((b) => b.id === bookId);
    if (!book && !requireAll) return [];
    if (!book) throw new AppError(400, 'UNKNOWN_BOOK', 'Remove unavailable books before ordering.');
    return {
      bookId,
      quantity,
      title: book.title,
      unitPrice: book.price,
      lineTotal: book.price * quantity,
    };
  });
  return { items: lines, grandTotal: lines.reduce((sum, line) => sum + line.lineTotal, 0) };
}
