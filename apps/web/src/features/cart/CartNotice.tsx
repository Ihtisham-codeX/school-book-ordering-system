import { useEffect, useState } from 'react';
import { useCart } from '../../context/CartContext';

export function CartNotice() {
  const { addedCount } = useCart();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (addedCount === 0) return;
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 2500);
    return () => clearTimeout(timer);
  }, [addedCount]);

  return (
    <div className="cart-notice" role="status">
      {visible && <p>Item Added to cart</p>}
    </div>
  );
}