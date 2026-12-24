# 12 – Scrum of Scrums Technical Work Allocation & Implementation Roadmap

> **Evaluations:** SoS Phase-I (28 Dec 2026) · Phase-II & Open House (4–5 Jan 2027)  
> **Baseline Status (per `Integrated Status Tracker.xlsx` & `Test and Demo Record.xlsx`):** Sprint 1 prototype complete; Sprint 2 stories US-01–US-05 `IN PROGRESS`, US-06–US-08 `PLANNED`, 0/35 tests run.  

---

## 1. Team A & Team B Technical Ownership

### Team A – Customer Experience & Frontend
- **Mah Gul Khan (SM A, Frontend Lead):** `HomePage`, `BookCard` / `BookGrid` (`US-01`), `BookDetailPage` (`US-05`), `Header` / `Footer`, `tokens.css` (from prototype), frontend component tests. *(Unavailable Fridays — prepares review input on Thursdays.)*
- **Muhammad Ahmad Cheema (Frontend Dev):** `SearchBar` (`US-02` UI), `FilterBar` (`US-03` UI), `SortSelect` (`US-04` UI), `CartDrawer` & `CartContext` (`US-06`, `US-07`), `CustomerForm` & `OrderNotices` (`US-09`–`US-14`), frontend tests.
- **Hajra Masood (Client Liaison):** Complete `D01` (extract/verify remaining authors, editions, ISBNs, publishers from client), obtain written decisions for `D03` (Chatbot), `R09` (JazzCash/Easypaisa), `D06` (hosting payment), and SRS §9 items; lead Client UAT.
- **Areeba Khalid (Docs & Trello):** Update traceability, Trello cards, and `Evidence Pack Index.xlsx` (`EV-01`–`EV-31`). *(Unavailable Fridays.)*

### Team B – Backend & Technical Services
- **Nashra Shakeel (SM B, Backend Lead):** Finalize SQLite schema (`D02`), `books.seed.json` import from `Data/`, filter query logic (`US-03`), API contract governance (`D05`), Risk Register & Dependency Log.
- **Sauban Ahmad (Backend & API Dev):** Express app, `GET /api/books` (`US-01`, `US-02`, `US-04`), `GET /api/books/filters` (`US-03`), `GET /api/books/:id` (`US-05`), `POST /api/cart/summary` (`US-08`), `POST /api/orders/whatsapp` (`US-11`), `GET /api/config/contact` (`US-13`), Supertest API suite.
- **Umar Javed (Chief SM, SoS Coordinator):** Run SoS-02/03, maintain `SoS Board.xlsx` & `Integrated Status Tracker.xlsx`, unblock `D05`/`D07`–`D10`. Chatbot (`US-20`) stays **blocked** unless `D03` written approval arrives.
- **Muhammad Ihtisham (Integration, QA & Deployment):** Cross-team integration (`D10`), Playwright E2E suite, execute `Test and Demo Record.xlsx` (`TC-01-01`–`TC-08-PV` + Sprint 3 cases), DoD verification, CI/CD & HTTPS deployment (`D06`).

---

## 2. Interface Ownership Matrix

| Interface / Artifact | Producer | Consumer | Dependency | Verification | Stories |
|---|---|---|---|---|---|
| `packages/shared` + `openapi.yaml` | Nashra, Sauban | Mah Gul, Ahmad | `D05` | `tsc --noEmit` + PR sign-off | US-01–US-14 |
| `theproviders.db` + `books.seed.json` | Nashra | Sauban | `D01`, `D02` | `npm run db:seed` + Zod check | US-01–US-05 |
| `GET /api/books`, `/books/:id`, `/filters` | Sauban | Mah Gul, Ahmad | `D07`, `D08` | Supertest + UI render | US-01–US-05 |
| `POST /api/cart/summary` | Sauban | Ahmad | `D09` | Supertest integer PKR check | US-06–US-08 |
| `POST /api/orders/whatsapp` | Sauban | Ahmad | `D04` | Supertest + real-phone `wa.me` | US-09–US-12 |
| Integrated Build + HTTPS Deploy | Ihtisham | Client / PO | `D06`, `D10` | Playwright E2E + DoD checklist | All V1 |

---

## 3. Remaining Implementation Roadmap

| Phase | Objectives & Tasks | Owners | Stories |
|---|---|---|---|
| **1. Foundation & Repo** | `git init`, npm workspaces (`apps/web`, `apps/api`, `packages/shared`), CI workflow | Ihtisham, Sauban, Mah Gul | Foundation |
| **2. Data & Contracts** | Lock `openapi.yaml` (`D05`), SQLite `001_init.sql` (`D02`), normalize `Data/` into `books.seed.json` + `public/images/books/` | Nashra, Sauban, Hajra | D01, D02, D05 |
| **3. Backend API** | Implement all 6 Express endpoints + Zod validation + Supertest suite | Sauban, Nashra | US-01–US-08 |
| **4. Catalogue UI** | Port prototype theme to React (`HomePage`, `BookGrid`, `SearchBar`, `FilterBar`, `SortSelect`, `BookDetailPage`) | Mah Gul, Ahmad | US-01–US-05 |
| **5. Cart & Totals** | `CartContext` (`localStorage`), `CartDrawer`, `POST /api/cart/summary` integration | Ahmad, Sauban | US-06–US-08 |
| **6. Checkout & Contact** | `CustomerForm`, validation, `POST /api/orders/whatsapp`, *"Press send..."* & No-COD notices, `ContactSection`, `FloatingWhatsApp` | Ahmad, Mah Gul, Sauban | US-09–US-14 |
| **7. QA & Phase-I Eval** | Run all `Test and Demo Record.xlsx` cases + Playwright E2E + real-phone `wa.me` tests | Ihtisham + Both Teams | DoD / Eval 1 (28 Dec) |
| **8. Deploy & Handover** | Deploy HTTPS (`D06`), load final client price list (`R06`), Client UAT sign-off, handover | Ihtisham, Hajra | Launch (01 Jan) / Eval 2 (4–5 Jan) |
