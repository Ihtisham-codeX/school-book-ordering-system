import { createContext, useContext, useState, type ReactNode } from 'react';
import type { CartItemInput } from '@the-providers/shared';

interface CartContextValue {
  items: CartItemInput[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  /** TODO(US-06, US-07, US-08 – Ahmad): Implement addItem, updateQuantity, removeItem, and POST /api/cart/summary sync. */
  totalCount: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  // Note: Per SRS §4, only { bookId, quantity } may be stored in browser storage — never customer PII.
  const [items] = useState<CartItemInput[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        totalCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
