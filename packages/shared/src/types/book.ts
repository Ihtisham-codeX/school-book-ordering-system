/**
 * Shared Book & Catalogue Types
 *
 * NOTE ON `inStock` (BR-8 Alignment):
 * Historical `Docs/api_contract.json` included `"inStock": true`. Per SRS Business Rule BR-8
 * ("The website does not show in-stock or out-of-stock status"), `inStock` is intentionally
 * omitted from the public `Book` contract pending formal Team A/B ratification.
 */

export type SortOption = 'price_asc' | 'price_desc' | 'title_asc' | 'title_desc';

export interface Book {
  id: string;
  title: string;
  author: string;
  publisher: string;
  edition: string | null;
  class: string;
  category: string;
  /** Whole Pakistani Rupees (PKR) — integer only, never floating point. */
  price: number;
  coverUrl: string | null;
  description?: string | null;
}

export interface BookQueryParams {
  q?: string;
  publisher?: string;
  class?: string;
  category?: string;
  sort?: SortOption;
}

export interface BooksResponse {
  count: number;
  books: Book[];
}

export interface FilterOptionsResponse {
  publishers: string[];
  classes: string[];
  categories: string[];
}
