import { useEffect, useState, type SyntheticEvent } from 'react';
import { Link, useSearchParams, useLocation } from 'react-router-dom';
import {
  BOOK_COVER_PLACEHOLDER_URL,
  type Book,
  SORT_OPTIONS,
  type FilterOptionsResponse,
} from '@the-providers/shared';
import { LoadingPage } from '../../components/common/LoadingPage';
import { AddToCartButton } from '../cart/AddToCartButton';
import { apiClient } from '../../services/apiClient';

export function formatPrice(price: number) {
  return `Rs ${price.toLocaleString('en-US')}`;
}

export function getClassLabel(grade: string) {
  return /^\d/.test(grade) ? `Class ${grade}` : grade;
}

export function showPlaceholderCover(e: SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.onerror = null;
  e.currentTarget.src = BOOK_COVER_PLACEHOLDER_URL;
}

export function BookCover({ book }: { book: Book }) {
  return (
    <img
      src={book.coverUrl ?? BOOK_COVER_PLACEHOLDER_URL}
      alt=""
      loading="lazy"
      onError={showPlaceholderCover}
    />
  );
}

export function BookCard({ book }: { book: Book }) {
  const { search } = useLocation();
  return (
    <li className="book">
      <Link to={`/books/${book.id}${search}`}>
        <span className="book-shelf">
          <BookCover book={book} />
        </span>
        <h2>{book.title}</h2>
      </Link>
      <p className="meta">
        {getClassLabel(book.class)}, {book.publisher}
      </p>
      <p className="price">{formatPrice(book.price)}</p>
      <AddToCartButton bookId={book.id} title={book.title} />
    </li>
  );
}

export function CataloguePage() {
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState<FilterOptionsResponse>();
  const [books, setBooks] = useState<Book[]>();
  const [filterError, setFilterError] = useState(false);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const query = params.toString();

  useEffect(() => {
    let active = true;
    setFilterError(false);
    apiClient
      .getFilters()
      .then((data) => {
        if (active) setFilters(data);
      })
      .catch(() => {
        if (active) setFilterError(true);
      });
    return () => {
      active = false;
    };
  }, [retry]);

  useEffect(() => {
    let active = true;
    setBooks(undefined);
    setFailed(false);
    const timer = setTimeout(
      () => {
        apiClient
          .getBooks(query ? '?' + query : '')
          .then((data) => {
            if (active) setBooks(data.books);
          })
          .catch(() => {
            if (active) setFailed(true);
          });
      },
      params.has('q') ? 250 : 0
    );
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [params, query, retry]);

  function control(key: string) {
    return {
      value: params.get(key) ?? '',
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const next = new URLSearchParams(params);
        const value = event.target.value;
        if (value) next.set(key, value);
        else next.delete(key);
        setParams(next, { replace: true });
      },
    };
  }

  return (
    <>
      <div className="intro">
        <h1>School books, delivered in Lahore</h1>
        <p>Pick your books here, then send us the order on WhatsApp.</p>
      </div>
      <div className="catalogue-tools" role="search" aria-label="Book catalogue">
        <label>
          Search by title
          <input type="search" maxLength={120} placeholder="Enter a book title" {...control('q')} />
        </label>
        <label>
          Publisher
          <select {...control('publisher')}>
            <option value="">All publishers</option>
            {filters?.publishers.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
        <label>
          Class
          <select {...control('class')}>
            <option value="">All classes</option>
            {filters?.classes.map((value) => (
              <option key={value} value={value}>
                {getClassLabel(value)}
              </option>
            ))}
          </select>
        </label>
        <label>
          Category
          <select {...control('category')}>
            <option value="">All categories</option>
            {filters?.categories.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
        <label>
          Sort by
          <select {...control('sort')}>
            {SORT_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="results-bar">
        <span role="status">
          {books &&
            (books.length
              ? books.length + (books.length === 1 ? ' book' : ' books')
              : 'No books found.')}
        </span>
        {query && (
          <button type="button" onClick={() => setParams({}, { replace: true })}>
            Clear all filters
          </button>
        )}
      </div>
      {filterError && (
        <p role="alert">
          Filters unavailable. <button onClick={() => setRetry((n) => n + 1)}>Retry filters</button>
        </p>
      )}
      {failed ? (
        <p className="error-box" role="alert">
          We couldn’t load the catalogue.{' '}
          <button onClick={() => setRetry((n) => n + 1)}>Retry</button>
        </p>
      ) : !books ? (
        <LoadingPage message="Loading books…" />
      ) : (
        <ul className="grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </ul>
      )}
    </>
  );
}
