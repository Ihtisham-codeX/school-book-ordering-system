import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <section className="info-page">
      <h1>About The Providers</h1>
      <p>We deliver books to your door in Lahore.</p>
      <p>
        Choose your books, then send us the order on WhatsApp or email. We confirm the price and
        delivery with you.
      </p>
      <p>
        <Link to="/">Browse the books</Link> or <Link to="/contact">contact us</Link>.
      </p>
    </section>
  );
}