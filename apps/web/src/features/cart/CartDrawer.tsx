import { useEffect, useState } from 'react';
import { ORDER_NOTICES, type CartSummaryResponse, type CartItemInput } from '@the-providers/shared';
import { useCart } from '../../context/CartContext';
import { apiClient } from '../../services/apiClient';
import { formatPrice } from '../catalogue/CataloguePage';
import { CustomerForm } from './CustomerForm';

export function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem } = useCart();
  const [summary, setSummary] = useState<CartSummaryResponse>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setSummary(undefined);
    setFailed(false);
    if (isDrawerOpen && items.length) {
      apiClient
        .summarize(items)
        .then((data) => {
          if (active) setSummary(data);
        })
        .catch(() => {
          if (active) setFailed(true);
        });
    }
    return () => {
      active = false;
    };
  }, [items, isDrawerOpen]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeDrawer();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  function renderItem({ bookId, quantity }: CartItemInput) {
    const book = summary?.items.find((b) => b.bookId === bookId);
    const title = book?.title ?? (summary ? 'Unavailable book' : bookId);

    return (
      <li key={bookId}>
        <p className="cart-title">{title}</p>
        {book && <p className="price">{formatPrice(book.lineTotal)}</p>}
        <div className="quantity">
          <button
            type="button"
            onClick={() => updateQuantity(bookId, quantity - 1)}
            disabled={quantity <= 1}
            aria-label={`Decrease quantity of ${title}`}
          >
            −
          </button>
          <span>{quantity}</span>
          <button
            type="button"
            onClick={() => updateQuantity(bookId, quantity + 1)}
            disabled={quantity >= 99}
            aria-label={`Increase quantity of ${title}`}
          >
            +
          </button>
          <button type="button" className="remove-btn" onClick={() => removeItem(bookId)}>
            Remove
          </button>
        </div>
      </li>
    );
  }

  return (
    <aside className="cart-drawer" aria-label="Shopping cart">
      <div className="cart-head">
        <h2>Your cart</h2>
        <button type="button" onClick={closeDrawer} aria-label="Close cart" autoFocus>
          ×
        </button>
      </div>

      {failed && (
        <p className="error-box" role="alert">
          We couldn’t load the prices. Close the cart and try again.
        </p>
      )}
      {items.length === 0 && <p>Your cart is empty.</p>}
      {!failed && !summary && items.length > 0 && <p>Loading your cart…</p>}
      {items.length > 0 && (
        <>
          <ul>{items.map(renderItem)}</ul>
          {summary && summary.items.length !== items.length && (
            <p role="alert">Remove unavailable books to continue.</p>
          )}
          {summary && (
            <p className="cart-total">
              <span>Total</span>
              <span>{formatPrice(summary.grandTotal)}</span>
            </p>
          )}
          <p className="meta">{ORDER_NOTICES.ADVANCE_PAYMENT}</p>
          <p className="meta">{ORDER_NOTICES.PRICE_DISCLAIMER}</p>
          <CustomerForm
            items={items}
            total={summary?.items.length === items.length ? summary.grandTotal : undefined}
          />
        </>
      )}
    </aside>
  );
}
