import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="status-page">
      <h1>Page not found</h1>
      <p>Error 404. This page doesn’t exist or has moved.</p>
      <Link to="/">Back to all books</Link>
    </section>
  );
}