# 13 – Technical Requirements Traceability Matrix

> **Sources:** `SRS_The_Providers.docx`, `User Stories The Providers.xlsx`, `Test and Demo Record.xlsx`, `Integrated Status Tracker.xlsx`  

| SRS ID | User Story | Acceptance Criterion (Summary) | Architectural Component | Data / API Interface | Test Case IDs | Owning Team | Current Status (Verified) |
|---|---|---|---|---|---|---|---|
| **FR-1** | **US-01** | Grid shows cover, title, author, PKR price | `BookGrid`, `BookCard`, `BookController` | `GET /api/books` (`books` table) | `TC-01-01`..`06` | Team A (Mah Gul) / Team B | Prototype only (`IN PROGRESS` in Tracker) |
| **FR-2** | **US-02** | Search by title with clear empty-state | `SearchBar`, `BookService` | `GET /api/books?q=` | `TC-02-01`..`06` | Team B (Sauban) / Team A | Prototype only (`IN PROGRESS`) |
| **FR-3** | **US-03** | Filter by publisher, class/grade, category (alone/combined) | `FilterBar`, `BookService` | `GET /api/books?publisher=&class=&category=`, `/books/filters` | `TC-03-01`..`07` | Team B (Nashra) / Team A | **Unimplemented** (prototype has category only) |
| **FR-4** | **US-04** | Sort by price (asc/desc) and title (A–Z / Z–A) | `SortSelect`, `BookService` | `GET /api/books?sort=` | `TC-04-01`..`07` | Team B (Sauban) / Team A | Partial (prototype missing Z–A) |
| **FR-5** | **US-05** | Book detail view (cover, publisher, edition, class, price) | `BookDetailPage`, `BookController` | `GET /api/books/:id` | `TC-05-01`..`06` | Team A (Mah Gul) / Team B | **Unimplemented** |
| **FR-6** | **US-06** | 1-click Add to Cart updates count/state | `BookCard`, `CartContext` | `POST /api/cart/summary` | `TC-06-PV` | Team A (Ahmad) / Team B | Prototype only (`PLANNED`) |
| **FR-7** | **US-07** | Increment, decrement, remove; 0 removes cleanly | `CartDrawer`, `CartItemRow` | `CartContext` + `POST /api/cart/summary` | `TC-07-PV` | Team A (Ahmad) / Team B | Prototype only (`PLANNED`) |
| **FR-8** | **US-08** | Accurate line totals & grand total in PKR | `CartDrawer`, `CartService` | `POST /api/cart/summary` | `TC-08-PV` | Team B (Sauban) / Team A | Prototype only (`PLANNED`) |
| **FR-9, BR-7** | **US-09** | Collect customer name, phone, delivery address | `CustomerForm` | Transient React state (no DB) | Planned (Sprint 3) | Team A (Ahmad) | Prototype only |
| **FR-10** | **US-10** | Block order if cart empty or field missing | `CustomerForm`, `validate.ts` | Zod `OrderRequestSchema` | Planned (Sprint 3) | Team A / Team B | Prototype only |
| **FR-11** | **US-11** | "Order on WhatsApp" opens prefilled `wa.me` message | `OrderService`, `CartDrawer` | `POST /api/orders/whatsapp` | Planned (Sprint 3) | Team A / Team B | Prototype only |
| **FR-11, FR-13** | **US-12** | Show "Press send in WhatsApp...", advance payment note, NO COD | `OrderNotices` | UI static copy | Planned (Sprint 3) | Team A | **Unimplemented** |
| **FR-14** | **US-13** | WhatsApp, phone, email, Lahore city on every page | `ContactSection`, `Footer` | `GET /api/config/contact` | Planned (Sprint 3) | Team A | Partial in prototype |
| **FR-15** | **US-14** | Floating WhatsApp button for unlisted book enquiries | `FloatingWhatsApp` | `GET /api/config/contact` | Planned (Sprint 3) | Team A | **Unimplemented** |
| **BR-2–6, 8** | **US-15–17** | Client manual review, payment verification, dispatch | Off-website WhatsApp ops | None (manual) | Manual UAT | Client Staff | Manual business process |
| **FR-12** | **US-18** | Optional "Order by email" | *Excluded from V1 baseline* | — | — | — | Optional (`PENDING CONFIRMATION`) |
| **UC-7** | **US-19** | Conditional Admin catalogue management | *Excluded from V1 baseline* | — | — | — | Conditional (`PENDING CONFIRMATION`) |
| **D03** | **US-20** | Conditional Chatbot/Agent assistant | *Blocked pending D03* | — | — | Team B (Umar) | `BLOCKED` |
