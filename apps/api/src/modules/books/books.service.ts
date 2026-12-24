import type { BooksResponse } from '@the-providers/shared';
import { BooksRepository } from './books.repository.js';

export class BooksService {
  constructor(private readonly repo: BooksRepository) {}

  getCatalogue(): BooksResponse {
    const books = this.repo.findAll();
    return {
      count: books.length,
      books,
    };
  }
}
