import { ORDER_NOTICES } from '@the-providers/shared';
import { useCart } from '../../context/CartContext';

/**
 * Shopping cart, customer details form, and WhatsApp order initiation boundary.
 * TODO(US-06..US-12 – Ahmad & Mah Gul): Implement item list, quantity controls,
 * customer name/phone/address transient state, validation, and POST /api/orders/whatsapp.
 */
export function CartDrawerPlaceholder() {
  const { isDrawerOpen, closeDrawer } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <aside
      aria-label="Shopping cart"
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        width: 'min(380px, 100%)',
        background: 'var(--surface)',
        borderLeft: '1px solid var(--line)',
        padding: '20px',
        zIndex: 50,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Your Cart (Scaffold)</h2>
        <button type="button" onClick={closeDrawer} aria-label="Close cart">
          ×
        </button>
      </div>
      <p className="meta">Cart management (US-06–US-08) and Customer Form (US-09–US-12) pending.</p>
      <p className="meta">{ORDER_NOTICES.ADVANCE_PAYMENT}</p>
      <p className="meta">{ORDER_NOTICES.PRESS_SEND}</p>
    </aside>
  );
}
