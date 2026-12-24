import type { SortOption } from '../types/book.js';

export const SORT_OPTIONS: ReadonlyArray<{ value: SortOption | ''; label: string }> = [
  { value: '', label: 'Sort: Featured' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'title_asc', label: 'Title: A to Z' },
  { value: 'title_desc', label: 'Title: Z to A' },
];

export const ORDER_NOTICES = {
  PRESS_SEND: 'Press send in WhatsApp to complete your order.',
  ADVANCE_PAYMENT: 'No Cash on Delivery (COD). Advance payment details are shared on WhatsApp.',
  PRICE_DISCLAIMER: 'Displayed prices are in PKR; final total and delivery charges are confirmed on WhatsApp.',
} as const;

/**
 * Placeholder author value used in `database/books.seed.json` when publisher price lists
 * omit author names. Flagged in `database/DATA_GAPS.md` for client verification.
 */
export const UNVERIFIED_AUTHOR_PLACEHOLDER = 'Editorial Board';

export const BOOK_COVER_PLACEHOLDER_URL = '/images/book-placeholder.svg';
