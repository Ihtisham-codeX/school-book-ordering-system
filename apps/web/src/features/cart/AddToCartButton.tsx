import { useCart } from '../../context/CartContext';

export function AddToCartButton({ bookId, title }: { bookId: string; title: string }) {
  const { items, addItem } = useCart();
  const quantity = items.find((item) => item.bookId === bookId)?.quantity ?? 0;

  return (
    <button
      type="button"
      className="add-btn"
      onClick={() => addItem(bookId)}
      aria-label={`Add ${title} to cart`}
    >
      {quantity ? `Add to cart (${quantity} in cart)` : 'Add to cart'}
    </button>
  );
}