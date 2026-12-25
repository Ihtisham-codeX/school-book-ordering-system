import type { Book, BooksResponse, BookQueryParams } from '@the-providers/shared';
import { AppError } from '../../middleware/validate.js';
import { BooksRepository } from './books.repository.js';

export class BooksService {
  constructor(private readonly repo: BooksRepository) {}

  getCatalogue(query: BookQueryParams): BooksResponse {
    const books = this.repo.findAll(query);
    return {
      count: books.length,
      books,
    };
  }

  getBookById(id: string): Book {
    const book = this.repo.findById(id);
    if (!book) {
      throw new AppError(404, 'BOOK_NOT_FOUND', 'Book not found');
    }
    return book;
  }
}
