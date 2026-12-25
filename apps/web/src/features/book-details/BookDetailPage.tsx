import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import type { Book } from '@the-providers/shared';
import { BookCover, formatPrice } from '../catalogue/CataloguePage';
import { LoadingPage } from '../../components/common/LoadingPage';
import { AddToCartButton } from '../cart/AddToCartButton';
import { apiClient, ApiHttpError } from '../../services/apiClient';

async function fetchBookById(id: string | undefined): Promise<Book | null> {
  if (!id) return null;
  try {
    return await apiClient.getBookById(id);
  } catch (err) {
    if (err instanceof ApiHttpError && (err.status === 404 || err.status === 400)) {
      return null;
    }
    throw err;
  }
}

function useBookDetails(id: string | undefined) {
  const [book, setBook] = useState<Book | null>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetchBookById(id)
      .then(setBook)
      .catch(() => setFailed(true));
  }, [id]);

  return { book, failed };
}

function renderBookInfo(book: Book) {
  return (
    <div className="detail-body">
      <BookCover book={book} />
      <div>
        <h1>{book.title}</h1>
        <p className="price">{formatPrice(book.price)}</p>
        <AddToCartButton bookId={book.id} title={book.title} />
        <dl>
          <dt>Class</dt>
          <dd>{book.class}</dd>
          <dt>Subject</dt>
          <dd>{book.category}</dd>
          <dt>Publisher</dt>
          <dd>{book.publisher}</dd>
          <dt>Author</dt>
          <dd>{book.author}</dd>
          <dt>Edition</dt>
          <dd>{book.edition ?? 'Not listed'}</dd>
        </dl>
      </div>
    </div>
  );
}

export function BookDetailPage() {
  const { search } = useLocation();
  const { id } = useParams<{ id: string }>();
  const { book, failed } = useBookDetails(id);

  if (failed) {
    return (
      <p className="error-box" role="alert">
        We couldn’t load this book. Refresh the page to try again.
      </p>
    );
  }
  if (book === undefined) return <LoadingPage message="Loading book…" />;

  return (
    <section className="detail">
      <Link to={'/' + search}>Back to all books</Link>
      {book === null ? <h1>We couldn’t find that book</h1> : renderBookInfo(book)}
    </section>
  );
}
