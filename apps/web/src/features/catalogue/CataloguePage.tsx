import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BOOK_COVER_PLACEHOLDER_URL, type Book, type HealthResponse } from '@the-providers/shared';
import { apiClient } from '../../services/apiClient';

/**
 * Catalogue page foundation (Team A: Mah Gul & Ahmad).
 * Proves live React -> Express -> SQLite connectivity.
 *
 * TODO(US-01): Style full hero & responsive grid matching prototype.
 * TODO(US-02): Implement SearchBar wired to GET /api/books?q=.
 * TODO(US-03): Implement FilterBar (Publisher, Class/Grade, Category) wired to GET /api/books/filters.
 * TODO(US-04): Implement SortSelect (Price asc/desc, Title A-Z/Z-A).
 * TODO(US-06): Wire "Add to cart" buttons to CartContext.
 */
export function CataloguePage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([apiClient.getHealth(), apiClient.getBooks()])
      .then(([healthData, booksData]) => {
        if (!active) return;
        setHealth(healthData);
        setBooks(booksData.books);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Failed to load catalogue');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section aria-labelledby="catalogue-heading">
      <div className="scaffold-banner">
        <h1 id="catalogue-heading">Book Catalogue Foundation</h1>
        <p>
          API Status:{' '}
          {health ? `${health.status} (SQLite: ${health.database}, ${health.bookCount} books)` : 'Checking...'}
        </p>
        <p className="meta">
          Module boundaries ready for Search (US-02), Filters (US-03), Sorting (US-04), and Cart (US-06).
        </p>
      </div>

      {loading && <p>Loading catalogue from SQLite...</p>}
      {error && (
        <div className="error-box" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid">
          {books.slice(0, 12).map((book) => (
            <article className="card" key={book.id}>
              <img
                src={book.coverUrl ?? BOOK_COVER_PLACEHOLDER_URL}
                alt={`${book.title} cover`}
                loading="lazy"
                onError={(e) => {
                  if (e.currentTarget.src !== window.location.origin + BOOK_COVER_PLACEHOLDER_URL) {
                    e.currentTarget.src = BOOK_COVER_PLACEHOLDER_URL;
                  }
                }}
              />
              <h3>
                <Link to={`/books/${book.id}`}>{book.title}</Link>
              </h3>
              <div className="meta">
                {book.publisher} · Class {book.class} · {book.category}
              </div>
              <div className="price">Rs {book.price.toLocaleString('en-US')}</div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
