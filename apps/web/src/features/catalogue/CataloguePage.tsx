import { useEffect, useState, type SyntheticEvent } from 'react';
import { Link } from 'react-router-dom';
import { BOOK_COVER_PLACEHOLDER_URL, type Book } from '@the-providers/shared';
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
  return (
    <li className="book">
      <Link to={`/books/${book.id}`}>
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

function useCatalogueBooks() {
  const [books, setBooks] = useState<Book[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    apiClient
      .getBooks()
      .then((data) => setBooks(data.books))
      .catch(() => setFailed(true));
  }, []);

  return { books, failed };
}

function renderBookGrid(books: Book[] | null, failed: boolean) {
  if (failed) {
    return (
      <p className="error-box" role="alert">
        We couldn’t load the books. Refresh the page to try again.
      </p>
    );
  }
  if (!books) return <LoadingPage message="Loading books…" />;
  if (books.length === 0) return <p>No books found.</p>;

  return (
    <ul className="grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </ul>
  );
}

export function CataloguePage() {
  const { books, failed } = useCatalogueBooks();

  return (
    <>
      <div className="intro">
        <h1>School books, delivered in Lahore</h1>
        <p>Pick your books here, then send us the order on WhatsApp.</p>
      </div>

      {/* Search, filters and sort go here */}

      {renderBookGrid(books, failed)}
    </>
  );
}