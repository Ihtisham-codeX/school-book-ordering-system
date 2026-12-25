# 03 – Frontend Architecture

> **Owner:** Team A – Mah Gul Khan (Frontend Lead), Muhammad Ahmad Cheema (Frontend Developer)  
> **Scope:** `apps/web` (React 18 + TypeScript + Vite)  

---

## 1. Design Continuity with Existing Prototype

The frontend preserves the visual identity of `The Providers – A Book Delivery.html`:
- **Palette:** `--bg: #f7efe4`, `--surface: #fffaf3`, `--ink: #141c2e`, `--muted: #6a5a4a`, `--brand: #141c2e`, `--accent: #b8895a`, `--line: #e3d3bf`.
- **Typography:** `Cormorant Garamond` (headings) and `Figtree` (body/UI).
- **Layout:** Sticky header with brand logo + navigation + Cart button (`Cart (N)`), Hero section with search, Catalogue tools + responsive grid, Contact section, Footer, and slide-over Cart Drawer.

---

## 2. Page Hierarchy & Routing

| Route | Component | Purpose | Related Stories |
|---|---|---|---|
| `/` | `HomePage` | Hero, Search, Filter/Sort bar, Book Grid, Contact section | US-01, US-02, US-03, US-04, US-06, US-13 |
| `/books/:id` | `BookDetailPage` | Full book details (cover, title, author, publisher, edition, class/grade, PKR price) + Add to Cart + Back to Catalogue (preserving query params) | US-05, US-06 |
| `*` | `NotFoundPage` | Clean 404 message with "Back to Catalogue" link | TC-05-04 |

*(Cart is implemented as a globally accessible slide-over `CartDrawer` available from every route, keeping checkout under 3 minutes per SRS §4.)*

---

## 3. Component Architecture

```text
src/
├── api/
│   └── client.ts              # Typed fetch wrapper for /api/*
├── components/
│   ├── layout/
│   │   ├── Header.tsx         # Sticky bar, logo, nav, Cart(count) button
│   │   ├── Footer.tsx         # Store summary & Lahore location
│   │   ├── ContactSection.tsx # WhatsApp, phone, email, city (FR-14)
│   │   └── FloatingWhatsApp.tsx # Fixed bottom-right enquiry button (FR-15)
│   ├── catalogue/
│   │   ├── SearchBar.tsx      # Debounced (250ms) title search input (US-02)
│   │   ├── FilterBar.tsx      # Publisher, Class/Grade, Category selects + Clear (US-03)
│   │   ├── SortSelect.tsx     # Featured, Price asc/desc, Title A-Z/Z-A (US-04)
│   │   ├── BookCard.tsx       # Cover (with fallback), title, author, Rs price, 1-click Add (US-01, US-06)
│   │   └── BookGrid.tsx       # Responsive CSS grid + loading skeleton + empty state
│   └── cart/
│       ├── CartDrawer.tsx     # Slide-over drawer (accessible focus trap)
│       ├── CartItemRow.tsx    # Title, unit price, -/qty/+ buttons, remove, line total (US-07, US-08)
│       ├── CustomerForm.tsx   # Name, phone, delivery address + inline errors (US-09, US-10)
│       └── OrderNotices.tsx   # "Press send in WhatsApp..." & "No COD / Advance payment" (US-12)
├── context/
│   └── CartContext.tsx        # Cart state + server summary sync
├── pages/
│   ├── HomePage.tsx
│   ├── BookDetailPage.tsx
│   └── NotFoundPage.tsx
├── styles/
│   └── tokens.css             # Exact prototype CSS variables & base styles
└── main.tsx
```

---

## 4. State Management Boundaries

| State Type | What It Holds | Storage / Lifetime | Rule |
|---|---|---|---|
| **URL Query State** | `q`, `publisher`, `class`, `category`, `sort` | Browser URL (`useSearchParams`) | Preserved when navigating to `/books/:id` and back (`TC-05-03`). |
| **Server-Derived State** | Book list, filter options, book detail, authoritative cart line/grand totals | In-memory React state fetched from `/api/*` | Server is the single source of truth for prices (`R06`). |
| **Shared Client Cart State** | `{ bookId: string; quantity: number }[]` | `CartContext` + `localStorage` (`providers-cart`) | Persists cart items across page refresh; **contains zero PII**. |
| **Transient Form State** | `name`, `phone`, `address` | Mounted `CustomerForm` inputs and in-memory order response | **Never** saved to `localStorage`/`sessionStorage`; cleared on drawer close or tab close (SRS §4 Privacy). |

---

## 5. Error Handling, Accessibility & Responsiveness

- **Missing Cover Image (`TC-01-04`):** `<img src={book.coverUrl || placeholder} onError={(e) => { e.currentTarget.src = placeholder }} alt={`${book.title} cover`} />`.
- **Empty & Error States (`TC-01-05`, `TC-02-04`, `TC-03-05`):** Dedicated empty-state component with a "Clear all filters" button and quick WhatsApp enquiry link; API failure displays a retry button.
- **Accessibility:** Semantic HTML (`<header>`, `<main>`, `<aside>`, `<article>`), `aria-pressed` / `aria-label` on controls, `role="alert"` on form validation errors, `:focus-visible` bronze outline (`3px solid #b8895a`), keyboard `Escape` closes `CartDrawer`.
- **Responsiveness:** Mobile-first CSS Grid (`repeat(auto-fill, minmax(180px, 1fr))` on mobile, `220px` on desktop), tested at `375px` (phone) and `1366px` (desktop) per `TC-01-03`.
