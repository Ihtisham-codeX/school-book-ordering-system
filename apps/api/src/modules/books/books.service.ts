import type { BooksResponse, BookQueryParams } from '@the-providers/shared';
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
}
