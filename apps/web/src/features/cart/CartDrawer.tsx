import { useEffect, useState } from 'react';
import { ORDER_NOTICES, type Book, type CartItemInput } from '@the-providers/shared';
import { useCart } from '../../context/CartContext';
import { apiClient } from '../../services/apiClient';
import { formatPrice } from '../catalogue/CataloguePage';

function useBooks(isOpen: boolean) {
  const [books, setBooks] = useState<Book[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setFailed(false);
    apiClient
      .getBooks()
      .then((data) => setBooks(data.books))
      .catch(() => setFailed(true));
  }, [isOpen]);

  return { books, failed };
}

// Uses catalogue prices until POST /api/cart/summary stops returning 501
function getTotal(items: CartItemInput[], books: Book[]) {
  return items.reduce((sum, item) => {
    const book = books.find((b) => b.id === item.bookId);
    return sum + (book ? book.price * item.quantity : 0);
  }, 0);
}

export function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem } = useCart();
  const { books, failed } = useBooks(isDrawerOpen);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeDrawer();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  function renderItem({ bookId, quantity }: CartItemInput) {
    const book = books?.find((b) => b.id === bookId);
    const title = book?.title ?? 'Unavailable book';

    return (
      <li key={bookId}>
        <p className="cart-title">{title}</p>
        {book && <p className="price">{formatPrice(book.price * quantity)}</p>}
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
      {!failed && !books && items.length > 0 && <p>Loading your cart…</p>}
      {books && items.length > 0 && (
        <>
          <ul>{items.map(renderItem)}</ul>
          <p className="cart-total">
            <span>Total</span>
            <span>{formatPrice(getTotal(items, books))}</span>
          </p>
          <p className="meta">{ORDER_NOTICES.ADVANCE_PAYMENT}</p>
        </>
      )}
    </aside>
  );
}