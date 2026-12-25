import { useContactConfig } from '../../features/contact/ContactPage';
import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { CartNotice } from '../../features/cart/CartNotice';
import { CartDrawer } from '../../features/cart/CartDrawer';

function FloatingWhatsApp() {
  const { contact } = useContactConfig();
  if (!contact?.whatsapp) return null;
  return (
    <a
      className="floating-chat"
      href={`https://wa.me/${contact.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Ask a question on WhatsApp"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="26"
        height="26"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 21l1.4-5A9.5 9.5 0 1 1 8 20z" />
        <path d="M8 7c-3 2 6 11 9 9l-3-2-1 1q-3-1-4-4l1-1z" />
      </svg>
      <span>WhatsApp</span>
    </a>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { totalCount, openDrawer } = useCart();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="wrap header-bar">
          <Link className="brand-link" to="/">
            The Providers
          </Link>
          <nav className="site-nav" aria-label="Main navigation">
            <NavLink to="/" end>
              Catalogue
            </NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <button type="button" className="cart-btn" onClick={openDrawer}>
              Cart ({totalCount})
            </button>
          </nav>
        </div>
      </header>

      <main id="main-content" className="wrap">
        {children}
      </main>

      <CartNotice />

      <footer className="site-footer">
        <div className="wrap">The Providers – Book Ordering Website · Lahore, Pakistan</div>
      </footer>

      <FloatingWhatsApp />
      <CartDrawer />
    </>
  );
}
