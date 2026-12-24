# 02 – Detailed System Architecture

> **Document Status:** Proposed Architecture  
> **Pattern:** Layered Modular Monolith (React SPA + Express REST API + In-Process SQLite)  

---

## 1. Architecture Pattern & Rationale

The system uses a **Layered Modular Monolith** deployed as a single Node.js service:
- **Why Modular Monolith (and not Microservices):** An 8-person student team building a ~15-feature local book-ordering site does not need distributed services, message queues, or multiple databases. A modular monolith gives Team A and Team B clean module boundaries while allowing single-command local startup and single-service deployment.
- **System Boundaries:** The website is strictly a **catalogue discovery and order-preparation** system. Order confirmation, stock verification, advance payment collection, and delivery occur **outside** the system on WhatsApp (`BR-3`, `BR-4`, `BR-8`).

---

## 2. System Context Diagram

```mermaid
flowchart LR
    Customer["Customer (Parent / Student / Teacher)"]
    ClientStaff["Client Staff (The Providers, Lahore)"]
    WebApp["The Providers Web Application (HTTPS)"]
    WhatsApp["WhatsApp (wa.me Click-to-Chat / WhatsApp Web)"]
    GoogleFonts["Google Fonts CDN"]

    Customer -->|"Browse, search, filter, cart, enter details"| WebApp
    WebApp -->|"Loads typography"| GoogleFonts
    WebApp -->|"Redirects with prefilled order text"| WhatsApp
    Customer -->|"Manually presses Send in WhatsApp"| WhatsApp
    WhatsApp -->|"Delivers structured order message"| ClientStaff
    ClientStaff -->|"Confirms stock, final price, payment & dispatch"| Customer
```

---

## 3. Container Diagram

```mermaid
flowchart TB
    subgraph Browser["Customer Browser (Mobile / Desktop)"]
        SPA["React 18 + Vite SPA (Proposed)"]
        SessionStore["Browser Storage (Cart IDs & Quantities Only)"]
        SPA <--> SessionStore
    end

    subgraph Server["Single Deployable Node.js 24 Container (HTTPS)"]
        Express["Express 4 REST API & Static File Server (Proposed)"]
        SQLite[("SQLite 3 Catalogue DB (theproviders.db)")]
        StaticAssets["Static Assets (dist/ + book covers)"]
        Express --> SQLite
        Express --> StaticAssets
    end

    WA["External: WhatsApp (wa.me)"]

    SPA -->|"HTTPS GET/POST /api/*"| Express
    SPA -->|"HTTPS GET / & /images/*"| StaticAssets
    SPA -->|"External Redirect (Prefilled URL)"| WA
```

---

## 4. Component Architecture Diagram

```mermaid
flowchart TB
    subgraph Frontend["Team A: apps/web (React SPA)"]
        CatalogUI["CatalogueGrid & BookCard"]
        SearchFilterUI["SearchBar, FilterBar & SortSelect"]
        DetailUI["BookDetailView"]
        CartUI["CartDrawer & QuantityControls"]
        OrderFormUI["CustomerForm & Validation"]
        ContactUI["ContactSection & FloatingWhatsApp"]
        ApiClient["Typed API Client (fetch)"]
    end

    subgraph Shared["Shared: packages/shared"]
        Types["Book, CartItem, OrderRequest Types & Zod Schemas"]
    end

    subgraph Backend["Team B: apps/api (Express Modular Monolith)"]
        Router["Express Router (/api)"]
        Validator["Zod Request Validator"]
        BookCtrl["BookController"]
        CartCtrl["CartController"]
        OrderCtrl["OrderController"]
        ConfigCtrl["ConfigController"]
        BookSvc["BookService (Search/Filter/Sort)"]
        CartSvc["CartService (PKR Integer Math)"]
        OrderSvc["WhatsAppMessageBuilder"]
        BookRepo["BookRepository (SQLite)"]
    end

    CatalogUI & SearchFilterUI & DetailUI & CartUI & OrderFormUI --> ApiClient
    ApiClient -->|"JSON over HTTPS"| Router
    Router --> Validator
    Validator --> BookCtrl & CartCtrl & OrderCtrl & ConfigCtrl
    BookCtrl --> BookSvc --> BookRepo
    CartCtrl --> CartSvc --> BookRepo
    OrderCtrl --> OrderSvc --> BookRepo
    Frontend -.->|"imports"| Types
    Backend -.->|"imports"| Types
```

---

## 5. Data Flow & Failure Boundaries

1. **Read-Only Catalogue Flow:** `SQLite → BookRepository → BookService → JSON Response → React UI`. Book prices used for cart totals are **always** fetched from SQLite on the server (`POST /api/cart/summary` and `POST /api/orders/whatsapp`), preventing client-side price tampering (`R06`).
2. **Transient PII Flow:** Customer `name`, `phone`, and `address` exist only in React component state, are sent in `POST /api/orders/whatsapp` to format and URL-encode the `wa.me` string, and are **immediately discarded** by the server (never written to SQLite, never logged).
3. **Failure Boundaries:**
   - *API unreachable:* Frontend displays a friendly retry banner + fallback contact link (`TC-01-05`).
   - *Missing cover image:* `<img>` `onError` swaps to `/images/book-placeholder.svg` (`TC-01-04`).
   - *WhatsApp unavailable on device:* UI displays the formatted order text with a "Copy Order Text" fallback and visible *"Press send in WhatsApp to complete your order"* reminder.
