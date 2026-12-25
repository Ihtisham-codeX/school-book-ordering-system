import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { CartItemInputSchema, type CartItemInput } from '@the-providers/shared';

const STORAGE_KEY = 'providers-cart';
const MAX_QUANTITY = 99;

interface CartContextValue {
  items: CartItemInput[];
  totalCount: number;
  addedCount: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (bookId: string) => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  removeItem: (bookId: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

// Only { bookId, quantity } is stored, never customer details
function loadItems(): CartItemInput[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    if (!Array.isArray(saved)) return [];
    const items = new Map<string, CartItemInput>();
    for (const entry of saved) {
      const parsed = CartItemInputSchema.safeParse(entry);
      if (parsed.success) items.set(parsed.data.bookId, parsed.data);
    }
    return [...items.values()];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItemInput[]>(loadItems);
  const [addedCount, setAddedCount] = useState(0);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage can be blocked; the cart still works until the page closes
    }
  }, [items]);

  function updateQuantity(bookId: string, quantity: number) {
    const safe = Math.min(Math.max(quantity, 1), MAX_QUANTITY);
    setItems((current) =>
      current.map((item) => (item.bookId === bookId ? { bookId, quantity: safe } : item))
    );
  }

  function addItem(bookId: string) {
    setAddedCount((count) => count + 1);
    setItems((current) => {
      if (!current.some((item) => item.bookId === bookId)) {
        return [...current, { bookId, quantity: 1 }];
      }
      return current.map((item) =>
        item.bookId === bookId
          ? { bookId, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
          : item
      );
    });
  }

  function removeItem(bookId: string) {
    setItems((current) => current.filter((item) => item.bookId !== bookId));
  }

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        addedCount,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        updateQuantity,
        removeItem,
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
