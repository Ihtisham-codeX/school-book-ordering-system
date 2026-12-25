# Project Status & Development Coordination – The Providers

> **Document Type:** Living Technical Coordination & Status Tracker  
> **Repository:** `https://github.com/Ihtisham-codeX/school-book-ordering-system`  
> **Default Branch:** `main`  
> **Last Verified Against Git:** `957f392` (`Merge pull request #1 from Ihtisham-codeX/setup/project-scaffold`)  

---

## 1. Current Repository & Integration Status

| Item | Verified State |
|---|---|
| **Remote Repository** | `https://github.com/Ihtisham-codeX/school-book-ordering-system` |
| **Default Branch (`main`)** | **Up to date with scaffold** at `957f392` (merged PR #1 from `setup/project-scaffold` `561d4b3` on `2026-12-25`). |
| **Preserved Remote History** | `55db0b6` (`Initial commit` – `README.md`) and `9bb70b8` (`Add project folder structure` – `backend/.gitkeep`, `docs/.gitkeep`, `frontend/.gitkeep`) by `Ihtisham-codeX`. |
| **Architecture & Contracts** | Completed in `docs/architecture/` (17 documents + 9 ADRs) and `docs/architecture/openapi.yaml`. |
| **Database Foundation** | Completed in `database/` (`schema.sql`, `books.seed.json`, `sample_queries.sql`, `DATABASE_DESIGN.md`, `DATA_DICTIONARY.md`, `DATABASE_HANDOVER.md`, `DATA_GAPS.md`, `ERD.md`). |
| **Monorepo Scaffold** | Merged on `main`: `packages/shared`, `apps/api`, `apps/web`, `scripts/sync-book-covers.mjs`, `.github/workflows/ci.yml`, `CONTRIBUTING.md`, `README.md`. |
| **Production Readiness** | **Not production-ready** — full user story logic (`US-01`–`US-14`), E2E verification, and HTTPS hosting remain in progress. |

---

## 2. Verified Technical Achievements vs. Pending Verification

### Local working tree

The catalogue controls (`GET /api/books`, `GET /api/books/filters`), book details (`GET /api/books/:id`), cart pricing (`POST /api/cart/summary`), customer form, WhatsApp order preparation (`POST /api/orders/whatsapp`), and floating enquiry link are implemented locally. Type checking, ESLint, production build, and **19/19 Vitest tests** (`3` shared, `7` API/Supertest, `9` web/RTL) passed locally. Real-device WhatsApp handoff, non-Chromium browsers, and live dev-proxy/E2E re-runs remain pending.

### Verified Completed
- **Technology Stack Locked:** React 18 + Vite 6 + TypeScript 5 + React Router v7 + CSS Custom Properties (`apps/web`); Node.js 24 LTS + Express 4 + TypeScript 5 + Zod + Helmet + `express-rate-limit` + `better-sqlite3` (`apps/api`); SQLite 3 (`database/`); shared contracts (`packages/shared`).
- **Database Design & Validation:**
  - Single-table `books` schema (`database/schema.sql`) with integer `price_pkr` (`CHECK` constraint rejecting negative/float values), `NOT NULL` checks, 5 query indexes, and zero PII/order/payment/stock tables (`SRS §4`, `BR-8`).
  - Standalone SQLite validation executed via Node.js `node:sqlite`: `74` priced books loaded (`Aquiline Publications`: 33, `Gleam Publications`: 16, `Kingstone Publisher's`: 25), `1` blank-price book (`aq-pri-urdu-5`) isolated in `pendingPriceConfirmation`, `5/5` invalid constraint tests rejected, and `11` query patterns verified.
  - `apps/api/src/database/seed.ts` integrated with `better-sqlite3`: seeded `74` books (`pendingPriceExcluded=1`) idempotently.
- **Book Cover Assets:** `scripts/sync-book-covers.mjs` copied and verified `40` unique `.jpg` cover files into `apps/web/public/images/books/` (`0` missing sources; `34` books with `coverUrl: null` fall back to `/images/book-placeholder.svg`).
- **Workspace Build & Unit/API Tests:** `npm install` (`448` packages), `npm run build -w @the-providers/shared`, `npm run typecheck`, `npm run lint`, `npm test` (`8/8` Vitest tests: `3` shared, `4` API/Supertest, `1` web/RTL), and `npm run build` passed on the scaffold commit.
- **Production Express Probe:** Compiled `apps/api/dist/server.js` (`NODE_ENV=production`) returned `200 OK` on `/api/health` (`bookCount: 74`), `/api/books` (`count: 74`), `/`, and `/images/books/aq-hc-01.jpg`.

### Deferred / Pending Verification
- **Vite Dev Server Proxy Check:** Live HTTP verification of `npm run dev:web` (`http://localhost:5173`) proxying `/api/*` to `http://localhost:3000`.
- **Production DB Overwrite Guard Check:** CLI exit verification of `NODE_ENV=production npm run db:seed` refusing overwrite without `--force`.
- **Formatting Check:** `npm run format:check`.
- **Additional E2E coverage** beyond the checkout journey in `e2e/storefront.spec.ts` remains pending.
- **GitHub Actions CI:** Verify green CI workflow execution (`.github/workflows/ci.yml`) on `main` and feature PRs.

---

## 3. Team Responsibilities & Evidence-Based Contribution Tracking

> **Tracking Rule:** Only verified Git commits, merged PRs, and repository artifacts are recorded as completed evidence. Planned work remains `Pending` until merged.

### Team A – Customer Experience & Frontend (`apps/web`)

| Member | Role | Assigned Scope | Verified Evidence in Repository | Current Status |
|---|---|---|---|---|
| **Mah Gul Khan** | SM A & Frontend Lead | `US-01` catalogue grid, `US-05` book detail page, prototype CSS continuity, component tests | Sprint 1 HTML prototype baseline (`The Providers – A Book Delivery.html`) | Frontend built locally on `web-pages`; not yet pushed; component tests added locally |
| **Muhammad Ahmad Cheema** | Frontend Developer | `US-02`–`US-04` search/filter/sort UI, `US-06`–`US-07` cart UI, `US-09`–`US-14` form, notices, WhatsApp redirect & contact | Sprint 1 HTML prototype baseline (`The Providers – A Book Delivery.html`) | Local implementation available for review |
| **Hajra Masood** | Client Liaison | `D01` missing catalogue metadata, `DATA_GAPS.md` client follow-ups, `D03`/`D06`/`R09` written client decisions, UAT | Client assets & price lists in `Data/` (19 Dec 2026) | `D01` partially complete; open client confirmations logged |
| **Areeba Khalid** | Documentation & Trello | Traceability updates, Trello board sync, `Evidence Pack Index.xlsx` | SPM/SRS/User Stories baseline documentation in local `Docs/` | Documentation baseline complete; ongoing sprint sync |

### Team B – Backend, QA & Coordination (`apps/api`, `database/`, `e2e/`)

| Member | Role | Assigned Scope | Verified Evidence in Repository | Current Status |
|---|---|---|---|---|
| **Nashra Shakeel** | SM B & Backend Lead | `D02` SQLite schema approval, `US-03` filter logic (`/api/books/filters`), `D05` API contract ratification, Risk/Dependency logs | `docs/api_contract.json` baseline; Risk/Dependency logs in local `Docs/` | `schema.sql` ready for `D02` team ratification |
| **Sauban Ahmad** | Backend & API Developer | `GET /api/books` search/filter/sort (`US-02`–`US-04`), `GET /api/books/:id` (`US-05`), `POST /api/cart/summary` (`US-08`), `POST /api/orders/whatsapp` (`US-11`), Supertest suite | Merged PR #1 (`957f392`), PR #2 (`92a61c7` search/cart/WhatsApp APIs), and local `GET /api/books/:id` + validation/test additions | Implemented locally and ready for review (uncommitted) |
| **Umar Javed** | Chief SM & SoS Coordinator | SoS coordination, `SoS Board.xlsx`, `Integrated Status Tracker.xlsx`, dependency escalation; conditional Chatbot (`US-20` blocked on `D03`) | SoS logs & status trackers in local `Docs/` | Active coordination; `US-20` remains blocked |
| **Muhammad Ihtisham** | Integration, QA & Deployment Lead | `D10` cross-team integration, Playwright E2E (`e2e/`), `Test and Demo Record.xlsx` execution, CI/CD & HTTPS deployment (`D06`) | Remote repo creation & structure commits (`55db0b6`, `9bb70b8`) | Deferred dev/E2E verification & `D06` setup pending |

---

## 4. User Story Progress Tracker

| Story ID | Title | Owning Team / Lead | Architecture / API Mapping | Current Status |
|---|---|---|---|---|
| **US-01** | Browse Book Catalogue | Team A (Mah Gul) / Team B | `CataloguePage` + `GET /api/books` | **In Progress** – grid UI built on `web-pages` (not yet pushed) |
| **US-02** | Search Books by Title | Team B (Sauban) / Team A (Ahmad) | `GET /api/books?q=` + `CataloguePage` | **Implemented locally** – Partial title search with a 250 ms debounce |
| **US-03** | Filter Books (Publisher, Class, Category) | Team B (Nashra) / Team A (Ahmad) | `GET /api/books/filters` + `GET /api/books` | **Implemented locally** – Combined publisher, class and category filters with reset |
| **US-04** | Sort Books (Price & Title A–Z/Z–A) | Team B (Sauban) / Team A (Ahmad) | `GET /api/books?sort=` + `CataloguePage` | **Implemented locally** – Ascending and descending price and title sorts |
| **US-05** | View Book Details | Team A (Mah Gul) / Team B (Sauban) | `BookDetailPage` + `GET /api/books/:id` | **Implemented locally** – `GET /api/books/:id` (200/404/400) implemented and wired into `BookDetailPage.tsx`; DoD & E2E review pending |
| **US-06** | Add Books to Cart | Team A (Ahmad) | `CartContext` | **In Progress** – add to cart built by Mah Gul (not yet pushed); confirm with Ahmad |
| **US-07** | Manage Cart Items & Quantities | Team A (Ahmad) | `CartDrawer` | **In Progress** – quantity and remove controls built by Mah Gul (not yet pushed); confirm with Ahmad |
| **US-08** | Calculate Cart Total (Integer PKR) | Team B (Sauban) / Team A (Ahmad) | `POST /api/cart/summary` | **Implemented locally** – Server-priced cart lines and totals (`summary.ts`); Supertest & RTL verified |
| **US-09** | Enter Customer Details (Transient) | Team A (Ahmad) | `CustomerForm` | **Implemented locally** – Transient name, phone and delivery address fields |
| **US-10** | Validate Order Information | Team A / Team B | `WhatsAppOrderRequestSchema` | **Implemented locally** – Shared client and API validation, unavailable book handling |
| **US-11** | Place Order Through WhatsApp | Team B (Sauban) / Team A (Ahmad) | `POST /api/orders/whatsapp` | **Implemented locally** – Repriced order, encoded `wa.me` URL (incl. Urdu/Unicode) and long-message fallback |
| **US-12** | Display Payment & Ordering Notices | Team A (Ahmad) | `ORDER_NOTICES` in `@the-providers/shared` | **Implemented locally** – Payment, delivery and manual Send notices in the cart |
| **US-13** | Display Client Contact Information | Team A / Team B | `ContactPage` + `GET /api/config/contact` | **In Progress** – Contact page built (not yet pushed); every-page display pending |
| **US-14** | Quick WhatsApp Enquiry (Floating Button) | Team A | `FloatingWhatsApp` | **Implemented locally** – Site-wide enquiry link from contact configuration |
| **US-15–17** | Manual Review, Payment Check & Dispatch | Client Staff | Off-website WhatsApp workflow | **Manual Business Process** |
| **US-18** | Order Through Email | Optional | — | **Excluded from V1 Baseline** (`PENDING CONFIRMATION`) |
| **US-19** | Manage Book Catalogue (Admin) | Conditional | — | **Excluded from V1 Baseline** (`PENDING CONFIRMATION`) |
| **US-20** | Chatbot / Agent Assistant | Team B (Umar) | — | **BLOCKED** (`D03` written client approval required) |

---

## 5. Technical Dependencies & Shared Contract Changes

### Key Dependencies
| ID | Dependency | Owner | Status | Notes |
|---|---|---|---|---|
| **D01** | Client catalogue data & cover assets | Hajra | **Partial** | `74` priced books & `40` covers in repo; `34` covers, authors/ISBNs, and `aq-pri-urdu-5` price missing (`database/DATA_GAPS.md`). |
| **D02** | SQLite database schema approval | Nashra | **Ready for Review** | `database/schema.sql` validated; requires Team A + Team B review before formal closure. |
| **D03** | Written approval for Chatbot (`US-20`) | Hajra → Umar | **Open / Blocked** | Excluded from codebase until written approval arrives. |
| **D04** | Cart, customer form & WhatsApp flow | Team A / Team B | **Implemented locally** | Device and end-to-end verification pending. |
| **D05** | Shared API contract alignment | Nashra, Sauban, Mah Gul | **Action Required** | Ratify `docs/architecture/openapi.yaml` and `packages/shared` over legacy `docs/api_contract.json`. |
| **D06** | Domain, hosting & HTTPS setup | Hajra, Ihtisham | **Open** | Client domain/hosting payment & deployment verification pending. |
| **D07–D10** | Catalogue/detail/cart endpoints & integrated build | Sauban, Ihtisham | **In Progress** | Foundation merged; endpoint implementation & E2E integration pending. |

### Shared Contract Change Log
| Date | Target | Change / Discrepancy | Ratification Status |
|---|---|---|---|
| `2026-12-25` | Shared customer schema and OpenAPI | Require at least seven phone digits and allow common formatting. Document cart limits and duplicate handling. | Local change awaiting team review |
| `2026-12-24` | `docs/architecture/openapi.yaml` & `packages/shared` | Removed `inStock` present in legacy `docs/api_contract.json` because **SRS BR-8** prohibits displaying stock status. | **Proposed — Requires Team A & B Sign-off** |
| `2026-12-24` | `packages/shared/src/types/book.ts` | Added `author` (per `FR-1`) and `title_desc` sort option (per `FR-4`). | **Implemented in `main` (`957f392`)** |

> **Contract Rule:** Any change to `packages/shared` or `docs/architecture/openapi.yaml` requires review by **Mah Gul** (Team A Lead) and **Nashra** (Team B Lead), followed by `npm run build -w @the-providers/shared`.

---

## 6. Error Reporting & Issue Resolution Log

### Active Known Issues
| Issue ID | Area | Description | Owner | Status |
|---|---|---|---|---|
| **ISS-01** | `apps/api` | `/api/books/:id` previously returned `501 NOT_IMPLEMENTED`. | Sauban, Nashra | **Resolved locally** (`GET /api/books/:id` implemented + wired in `BookDetailPage.tsx`; pending commit/PR) |
| **ISS-02** | `database/` | `74` seeded records use unverified placeholder author `'Editorial Board'`; `34` books have `cover_url: null`; `aq-pri-urdu-5` has no confirmed PKR price. | Hajra, Nashra | **Open** (Logged in `database/DATA_GAPS.md`) |
| **ISS-03** | `docs/api_contract.json` | Legacy contract still contains `inStock: true` (conflicts with `BR-8`) and placeholder phone/email values. | Nashra, Mah Gul | **Open** (Pending team agreement to update or archive) |
| **ISS-04** | Verification | Vite dev proxy (`http://localhost:5173` → `/api`), `NODE_ENV=production db:seed` guard, and `format:check` were deferred. | Ihtisham | **Pending Verification** |
| **ISS-05** | Setup (Windows, Node 24) | `better-sqlite3` `11.10.0` failed on Windows/Node 24. `^12.2.0` is now in `apps/api/package.json` and `package-lock.json` (PR #2); local `node_modules` should be synced via `npm ci` if still at `11.10.0`. | Sauban, Mah Gul | **Resolved in `package.json` / lockfile** |

### How Developers Report New Errors or Blockers
Add a row to the table above (or open a GitHub Issue referencing the User Story ID) with:
1. **Command / Endpoint / Route** where the failure occurred.
2. **Exact error output** (never include `.env` secrets or customer PII).
3. **Owner & Story ID** (`US-xx`) and whether it blocks another team (`D01`–`D10`).

---

## 7. Git Collaboration Rules

1. **Sync `main` First:** `git checkout main && git pull origin main`
2. **Branch per Story:** Never commit directly to `main`. Create short-lived branches (`feature/us-02-title-search`, `feature/us-03-book-filters`, `fix/catalogue-image-paths`).
3. **Safe Operations Only:** Never use `git push --force`, `git reset --hard`, or `git clean -fd` on shared branches.
4. **Never Commit Ignored/Private Files:** `.env`, `database/*.db`, `*.zip`, `node_modules/`, `dist/`, `Data/`, and private `Docs/*.docx`/`*.xlsx`/`*.pptx` are excluded via `.gitignore`.
5. **Pre-PR Checklist:** Run `npm run build -w @the-providers/shared && npm run typecheck && npm run lint && npm run format:check && npm test && npm run build`.
6. **Pull Requests:** Target `main`, reference the User Story ID, and obtain at least **1 peer review** before merging.

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed instructions.

---

## 8. Daily Developer Updates Log

> Developers should append one concise dated row after each working session or Pull Request.

| Date | Member | Team | Branch / PR / Commit | Completed Work (Verified) | Next Planned Step | Blockers |
|---|---|---|---|---|---|---|
| `2026-12-13` | Muhammad Ihtisham | Team B | `main` (`55db0b6`, `9bb70b8`) | Created GitHub repository, initial `README.md`, and `backend/`, `docs/`, `frontend/` placeholders. | Integrate QA & E2E verification once stories land. | None |
| `2026-12-25` | Sauban Ahmad | Team B | PR #1 (`957f392` ← `561d4b3`) | Merged monorepo scaffold (`apps/web`, `apps/api`, `packages/shared`), SQLite `database/` package, 40 cover assets, CI workflow, and docs into `main`. | Implement `US-02`, `US-04`, `US-05`, `US-08`, and `US-11` backend endpoints. | `D05` `inStock` ratification; `D01` missing metadata |
| `2026-12-25` | Mah Gul Khan | Team A | `web-pages` (not yet pushed) | Catalogue grid, book details, cart panel, About, Contact, 404 and loading pages, meta tags, client card colours, mobile layout. Typecheck, lint, 1 existing web test and build passed on a test copy. | Minor changes, component tests, push and open PR | `ISS-05`; `501` endpoints (`ISS-01`) |
| `2026-12-25` | Local workspace | A/B | Uncommitted | Catalogue search, filters, sort, checkout, WhatsApp enquiry, API and component tests | Device checks and review | D05 |
| `2026-12-25` | Sauban Ahmad | Team B | `main` (ready for authorized direct push) | Implemented `GET /api/books/:id` (`validateParams`, `findById`, `getBookById`, 200/404/400), integrated `BookDetailPage.tsx` via `apiClient.getBookById`, verified & expanded Supertest coverage (`api.test.ts` 7/7) for existing `POST /api/cart/summary` & `POST /api/orders/whatsapp` endpoints, added RTL 404 test (`Storefront.test.tsx` 8/8), rebuilt `@the-providers/shared`, and replaced `ANTIGRAVITY_ARCHITECTURE_PROMPT.md` with `AGENTS.md` (including Mandatory Feature Branch Policy). Typecheck, lint, 19/19 Vitest tests, and build passed. | Verify remote CI run; resume feature-branch PR workflow for next tasks. | `D05` (`inStock`), `D01` metadata |
| `YYYY-MM-DD` | *(Developer Name)* | *(A/B)* | *(branch / PR)* | *(Link actual commit/PR and test result)* | *(Next task)* | *(None / Dependency ID)* |