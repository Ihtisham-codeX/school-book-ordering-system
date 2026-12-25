import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { CartNotice } from '../../features/cart/CartNotice';
import { CartDrawer } from '../../features/cart/CartDrawer';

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
        <div className="wrap">
          The Providers – Book Ordering Website · Lahore, Pakistan · Development Foundation
        </div>
      </footer>

      <CartDrawer />
    </>
  );
}