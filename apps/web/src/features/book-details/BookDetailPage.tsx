import { Link, useParams } from 'react-router-dom';

/**
 * Book detail view placeholder.
 * TODO(US-05 – Mah Gul): Fetch GET /api/books/:id and display cover, title, author,
 * publisher, edition (fallback if null), class/grade, PKR price, and Add to Cart.
 */
export function BookDetailPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <section className="scaffold-banner" aria-labelledby="detail-heading">
      <h1 id="detail-heading">Book Details (US-05 Placeholder)</h1>
      <p>Requested Book ID: {id}</p>
      <p className="meta">
        Pending Team A implementation against <code>GET /api/books/:id</code>.
      </p>
      <Link to="/">← Back to Catalogue</Link>
    </section>
  );
}
