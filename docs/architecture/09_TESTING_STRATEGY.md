# 09 – Testing Strategy

> **Owner:** Muhammad Ihtisham (Integration, QA & Testing Lead — both teams)  
> **Baseline:** `Docs/23 Test and Demo Record.xlsx` (35 planned test cases for US-01–US-08; 0 run as of 15 Dec 2026)  
> **DoD Alignment:** `Docs/03 Definition of Done.docx` (§2 DoD-D03, D04, D08 & §6)  

---

## 1. Testing Pyramid & Tooling

| Level | Tools | Scope | Who Writes / Runs |
|---|---|---|---|
| **Unit Tests** | Vitest | Monetary PKR math, Zod schemas, WhatsApp message builder, cart reducer | Sauban, Nashra, Ahmad |
| **Component Tests** | Vitest + `@testing-library/react` | `BookCard`, `SearchBar`, `FilterBar`, `SortSelect`, `CartDrawer`, `CustomerForm` | Mah Gul, Ahmad |
| **API & Integration Tests** | Vitest + `supertest` (against temp SQLite) | `GET /api/books`, `/books/filters`, `/books/:id`, `POST /cart/summary`, `POST /orders/whatsapp` | Sauban, Ihtisham |
| **E2E & Cross-Browser** | Playwright (Chromium + 375px mobile) | Full journey: browse → search/filter → detail → cart → form → `wa.me` URL | Ihtisham |
| **Manual / Device UAT** | Real Android/iOS + Desktop Chrome/Safari/Edge/Firefox | Real WhatsApp app redirect, <3 min order timing, client price-list cross-check (`R04`, `R06`) | Ihtisham, Hajra, Client |

---

## Current automated coverage

Run `npm run build -w @the-providers/shared` followed by `npm test` from the repository root.

- `apps/web/tests/App.test.tsx` and `Storefront.test.tsx` cover catalogue loading, URL controls and reset, detail navigation, enquiry destination, validation, transient customer data, quantity updates, removal, unavailable books, changed totals, retry and long orders. The tests mock WhatsApp navigation.
- `apps/api/tests/api.test.ts` uses a temporary seeded SQLite database for catalogue queries, all four sort orders, cart pricing, validation, message contents and URL encoding.
- `packages/shared/tests/schemas.test.ts` covers query, price and request schemas.

`e2e/storefront.spec.ts` runs the search, sort, cart and checkout journey at 375 px and 1366 px. It intercepts WhatsApp requests and checks the generated URL. With the seeded app running, use `npm run test:e2e`. Set `PLAYWRIGHT_BASE_URL` to target a different local server and `PLAYWRIGHT_CHANNEL=chrome` to use installed Chrome.

Real WhatsApp handoff and other browsers remain manual or planned checks. Use test data and stop before sending.

## 2. Planned Story-Linked Test Coverage

- **US-01–US-05 (`TC-01-01` to `TC-05-06`):** Target all 32 positive, negative, and integration cases from `Test and Demo Record.xlsx` (including missing cover fallback `TC-01-04`, API down `TC-01-05`, case-insensitive search `TC-02-03`, combined filters `TC-03-04`, equal-price stable sort `TC-04-06`, invalid ID 404 `TC-05-04`, missing edition `TC-05-05`).
- **US-06–US-08 (`TC-06-PV` to `TC-08-PV`):** Expand planned placeholders into concrete automated tests for 1-click add, increment/decrement/zero-remove, and server-verified PKR line/grand totals.
- **US-09–US-14 (Sprint 3):** Add tests for empty-cart block, missing-field errors, `wa.me` URL encoding, *"Press send in WhatsApp..."* + *"No COD"* notices, contact info visibility, and floating WhatsApp button.

---

## 3. DoD Verification & Academic Demo Evidence

Per `Definition of Done.docx` §6 and `Evidence Pack Index.xlsx` (`EV-21`, `EV-23`):
- Every Sprint Review demo **must** run against the integrated build (`D10`), never mocked/isolated screenshots.
- Automated test runs (`npm test`) produce real terminal/HTML reports archived as evidence; manual real-phone WhatsApp tests are logged with dated screenshots in `Docs/23 Test and Demo Record.xlsx`.
