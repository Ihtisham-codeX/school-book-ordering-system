# 07 – Shopping Cart & WhatsApp Order Flow

> **Owners:** Team A (Ahmad, Mah Gul – Cart UI & Form) ↔ Team B (Sauban – Calculation & Message Builder)  
> **Related Stories:** US-06, US-07, US-08, US-09, US-10, US-11, US-12, US-15, US-16, US-17  

---

## 1. Cart Data Structure & Persistence Strategy

- **Client Cart State (`providers-cart` in `localStorage`):**
  ```ts
  interface CartItemState {
    bookId: string;
    quantity: number; // Integer >= 1, <= 99
  }
  ```
- **Why store only `{ bookId, quantity }` in `localStorage`:**
  1. Preserves cart across accidental browser refreshes.
  2. Prevents stale cached prices (`R06`): when the drawer opens or its contents change, `POST /api/cart/summary` fetches live integer PKR prices from SQLite. If a `bookId` is no longer in the catalogue, the server omits it and the UI notifies the customer.
  3. **Zero PII** is ever stored in `localStorage` (`SRS §4`).

---

## 2. Cart State Transitions & Monetary Rules

1. **Add to Cart (`US-06`):** 1 click adds `quantity: 1` (or increments existing item by `1`).
2. **Increment / Decrement (`US-07`):** `+` increments up to `99`; `−` stops at one. Use Remove to delete a line.
3. **Remove Item (`US-07`):** Explicit remove button deletes the key immediately.
4. **Monetary Math (`US-08`):**
   - `lineTotal = unitPrice_pkr * quantity` (exact integer multiplication).
   - `grandTotal = sum(lineTotal)` (exact integer addition).
   - Display formatted as `Rs 1,250` (`"Rs " + value.toLocaleString("en-US")`).
   - **Business Rule `BR-5`:** Displayed totals are estimates; the client confirms final price and delivery charges on WhatsApp.

---

## 3. Sequence Diagrams

### 3.1 Add to Cart, Update Quantity & Calculate Total
```mermaid
sequenceDiagram
    actor C as Customer
    participant UI as CartUI / BookCard
    participant Ctx as CartContext (localStorage)
    participant API as POST /api/cart/summary
    participant DB as SQLite (books)

    C->>UI: Click "Add to cart" or "+ / -"
    UI->>Ctx: Dispatch ADD / SET_QTY or REMOVE
    Ctx->>Ctx: Save [{ bookId, quantity }] to localStorage
    UI->>API: When open, POST { items }
    API->>DB: SELECT id, title, price_pkr WHERE id IN (...)
    DB-->>API: Authoritative PKR prices
    API-->>UI: 200 { items (with lineTotal), grandTotal }
    UI-->>UI: Render updated count, line totals, grand total
```

### 3.2 Customer Validation & WhatsApp Order Initiation
```mermaid
sequenceDiagram
    actor C as Customer
    participant Form as CustomerForm & CartDrawer
    participant API as POST /api/orders/whatsapp
    participant WA as WhatsApp (wa.me)
    actor Staff as Client Staff

    C->>Form: Enter name, phone, address & click "Order on WhatsApp"
    Form->>Form: Client Zod check (non-empty cart + all 3 fields)
    alt Missing cart item or field
        Form-->>C: Block & show inline error (US-10)
    else Valid
        Form->>API: POST { customer, items } (not logged, not stored)
        API->>API: Re-verify prices from SQLite & build message
        API-->>Form: 200 { whatsappUrl, message, grandTotal }
        Form->>Form: Show "Press send in WhatsApp to complete your order" + No COD notice (US-12)
        Form->>WA: Open https://wa.me/923324142051?text=...
        Note over C,WA: Website CANNOT verify if customer pressed Send
        C->>WA: Manually presses Send
        WA->>Staff: Receives structured order message (US-15)
        Staff->>C: Confirms stock, final total, advance payment & dispatches (US-16, US-17)
    end
```

---

## 4. WhatsApp Integration & State Distinction

- **Mechanism:** Simple click-to-chat deep link (`https://wa.me/<number>?text=<encodeURIComponent(message)>`). **No** WhatsApp Business API credentials, webhooks, or per-message fees are needed for V1.
- **Number Formatting:** Stored in E.164 digits without `+` (e.g., `923324142051`).
- **Long orders** use a copy button and a separate chat link when the full URL exceeds 1,800 characters. If clipboard access fails, select and copy the displayed message manually. Shorter orders also provide a link if the browser blocks the new tab.
- **Price checks** run on each order request. Unknown or duplicate book IDs block the order. A changed grand total requires reopening the drawer for review.
- **Honest State Model:**
  1. *Order Prepared* (API returned `whatsappUrl`) → Website state.
  2. *WhatsApp Opened* (`window.open` triggered) → Website state; **NOT** order completion (`FR-11`).
  3. *Message Sent / Order Received / Order Accepted / Payment Confirmed / Dispatched* → **External manual states** on WhatsApp (`US-15`–`US-17`), unverifiable by the website.
- **Privacy Note:** Passing customer details in a `wa.me` query string places them in the browser's navigation/external-link history on the customer's own device. Opening in a new tab (`noopener,noreferrer`) and avoiding any server-side URL logging or analytics tracking on the `wa.me` URL minimizes exposure.
