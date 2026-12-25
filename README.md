# The Providers – School Book Ordering System

> **Note:** Preserves the initial repository setup from `Ihtisham-codeX` (`The Providers — School Book Ordering Website (SPM Project)`).

## Project Description

**The Providers** is a mobile-first school book catalogue and WhatsApp order-preparation website built for a local book distributor in Lahore, Pakistan (UET Lahore Software Project Management course, Fall 2026).

Instead of exchanging unstructured chat messages, customers (parents, students, and teachers) browse school books by publisher, class/grade, and category, manage a shopping cart, enter their delivery details, and generate a structured prefilled **WhatsApp** (`wa.me`) order message. Customers review the message and press Send in WhatsApp.

## Project Status & Development Coordination

- **Requirements & Architecture:** Documented in `docs/architecture/` and `docs/architecture/openapi.yaml`.
- **Database Design & Validation:** Standalone SQLite 3 schema, 74 seeded priced books, and query validation completed in `database/`.
- **Application Foundation:** Merged to `main` (`957f392`) as an npm-workspaces TypeScript monorepo (`apps/web`, `apps/api`, `packages/shared`) with live SQLite health check and basic catalogue retrieval.
- **Remaining work** includes the dedicated book detail endpoint, end-to-end QA and production HTTPS deployment.

### Using the storefront

1. Search by part of a title. Combine publisher, class and category, then sort by price or title in either direction. The URL keeps these choices through book details. **Clear all filters** restores the full catalogue.
2. Add books and open **Cart**. The API checks current SQLite prices. Remove any unavailable books before continuing.
3. Enter a full name, phone number and delivery address. Choose **Order on WhatsApp**. If the browser blocks the new tab, follow the link in the cart. For long orders, copy the message and paste it into the linked chat.
4. Review the order and press **Send**. Staff confirm availability, charges and advance payment in WhatsApp. The floating WhatsApp link starts a separate enquiry without including the cart or customer details.

Set `STORE_WHATSAPP` to the store’s international number (8–15 digits, no plus sign or spaces). The website saves only book IDs and quantities. Closing the cart clears delivery details. WhatsApp links may appear in browser history, and copying a message places it on the device clipboard.

Run `npm run build -w @the-providers/shared` before `npm test` on a fresh checkout. See [test coverage](docs/architecture/09_TESTING_STRATEGY.md) and [the order flow](docs/architecture/07_CART_AND_WHATSAPP_FLOW.md).

### Development Coordination

> **[PROJECT_STATUS.md](PROJECT_STATUS.md) is the single shared coordination tracker for all team members.**  
> Check it before starting work to view verified build/test status, individual story ownership, shared contract changes, known issues, technical dependencies (`D01`–`D10`), and daily developer updates.

## Technology Stack

- **Frontend (`apps/web`):** React 18, Vite 6, TypeScript 5, React Router v7, CSS Custom Properties (`Cormorant Garamond` & `Figtree` fonts).
- **Backend (`apps/api`):** Node.js 24 LTS, Express 4, TypeScript 5, Zod, Helmet, `express-rate-limit`, `better-sqlite3`.
- **Database (`database/`):** SQLite 3 (single `books` catalogue table, integer PKR prices).
- **Shared (`packages/shared`):** Shared TypeScript interfaces, Zod validation schemas, and constants.
- **Testing & Tooling:** Vitest, React Testing Library, Supertest, Playwright, ESLint, Prettier, GitHub Actions.

## System Architecture

```mermaid
flowchart LR
    Customer["Customer Browser (Mobile / Desktop)"]
    Web["React 18 + Vite SPA (apps/web)"]
    API["Express 4 REST API (apps/api)"]
    DB[("SQLite 3 Catalogue DB (database/theproviders.db)")]
    WA["WhatsApp Click-to-Chat (wa.me)"]

    Customer --> Web
    Web -->|"JSON over /api/*"| API
    API -->|"Read-only SQL queries"| DB
    Web -->|"Prefilled Order URL"| WA
```

See [docs/architecture/README.md](docs/architecture/README.md) for full architecture diagrams, ADRs, security model, and traceability.

## Repository Structure

| Path | Purpose |
|---|---|
| `apps/web/` | Team A React + Vite + TypeScript frontend application and public book cover assets |
| `apps/api/` | Team B Express + TypeScript modular monolith REST API and SQLite database runner |
| `packages/shared/` | Shared TypeScript contracts, Zod validation schemas, and constants |
| `database/` | Authoritative SQLite `schema.sql`, `books.seed.json`, `sample_queries.sql`, ERD, and data-gap docs |
| `docs/architecture/` | System architecture documents, ADRs, and `openapi.yaml` |
| `scripts/` | Utility scripts (e.g., `sync-book-covers.mjs`) |
| `backend/`, `frontend/` | Preserved initial placeholder folders from repository creation |

## Prerequisites

- **Node.js:** `>= 22.0.0` (tested on `v24.15.0` LTS)
- **npm:** `>= 10.0.0` (tested on `11.12.1`)
- **Git:** `>= 2.40.0`

## Installation Instructions

```bash
git clone https://github.com/Ihtisham-codeX/school-book-ordering-system.git
cd school-book-ordering-system
git checkout main
git pull origin main
npm install
npm run build -w @the-providers/shared
```

## Environment Configuration

Create a local `.env` file from `.env.example` (never commit `.env`):

```bash
cp .env.example .env
```

Default example values run the API on port `3000`, Vite dev server on port `5173`, and SQLite at `./database/theproviders.db`.

## Database Setup

Initialize the SQLite schema and load the 74 verified priced books:

```bash
npm run db:seed
```

To initialize tables without inserting seed records:

```bash
npm run db:init
```

## Running the Application

Start both the Express API and React Vite dev server together:

```bash
npm run dev
```

- **Frontend URL:** `http://localhost:5173`
- **Backend API Base URL:** `http://localhost:3000/api`
- **Health Check:** `http://localhost:3000/api/health`

## Development Commands

| Command | Description |
|---|---|
| `npm run dev` | Run Express API and Vite frontend concurrently |
| `npm run dev:web` | Run frontend dev server only |
| `npm run dev:api` | Run backend API dev server only |
| `npm run build` | Build `@the-providers/shared`, `@the-providers/web`, and `@the-providers/api` |
| `npm run start` | Start compiled Express server (`NODE_ENV=production` serves `apps/web/dist`) |
| `npm run typecheck` | Run TypeScript checks across all workspaces |
| `npm run lint` | Run ESLint across repository |
| `npm run format` / `format:check` | Format or verify formatting with Prettier |
| `npm run test` | Run Vitest unit, component, and Supertest API suites |
| `npm run test:e2e` | Run desktop and mobile Playwright checks against the running app (default `http://localhost:5173`). Set `PLAYWRIGHT_CHANNEL=chrome` for installed Chrome or use Playwright Chromium. |
| `npm run db:init` / `db:seed` | Initialize or seed SQLite database |

## API Documentation

- OpenAPI 3.0 Specification: [docs/architecture/openapi.yaml](docs/architecture/openapi.yaml)
- API & Integration Contracts: [docs/architecture/06_API_AND_INTEGRATION_CONTRACTS.md](docs/architecture/06_API_AND_INTEGRATION_CONTRACTS.md)
- Database Handover: [database/DATABASE_HANDOVER.md](database/DATABASE_HANDOVER.md)

## Team Structure (Scrum of Scrums)

### Team A – Customer Experience and Frontend
- **Mah Gul Khan:** Scrum Master A and Frontend Lead
- **Muhammad Ahmad Cheema:** Frontend Developer
- **Hajra Masood:** Client Liaison
- **Areeba Khalid:** Documentation and Trello Manager

### Team B – Backend and Technical Services
- **Nashra Shakeel:** Scrum Master B and Backend Lead
- **Sauban Ahmad:** Backend and API Developer
- **Umar Javed:** Chief Scrum Master and SoS Coordinator
- **Muhammad Ihtisham:** Integration, QA and Deployment Lead

## Contribution Workflow

1. Pull the latest default branch: `git checkout main && git pull origin main`
2. Create a short-lived story branch: `git checkout -b feature/us-02-title-search`
3. Implement your assigned story, run `npm run typecheck && npm run lint && npm test`
4. Commit using conventional format (`feat(US-02): implement title search`) and open a Pull Request.

See [CONTRIBUTING.md](CONTRIBUTING.md) for full details.

## AI-Assisted Development

All team members using AI coding assistants (such as Antigravity, Claude Code, Codex, Cursor, or Copilot) **must** instruct their assistant to read [AGENTS.md](AGENTS.md) and [PROJECT_STATUS.md](PROJECT_STATUS.md) before making any changes. `AGENTS.md` defines the mandatory rules for contributor scope, shared contracts, privacy protection, testing, and Git safety.

## Important Business Constraints (Version 1)

- **No Cash on Delivery (COD)** — advance online payment arranged directly on WhatsApp (`BR-1`, `BR-2`).
- **No embedded payment gateway** — website takes no payment (`BR-3`).
- **No customer accounts or login** — guest browsing and ordering only.
- **No stock status displayed** — availability confirmed manually on WhatsApp (`BR-8`).
- **Zero persistent customer PII** — name, phone, and address are never saved to SQLite, logs, or `localStorage`.

## Documentation

- [Architecture Index](docs/architecture/README.md)
- [Database Design](database/DATABASE_DESIGN.md)
- [Data Dictionary](database/DATA_DICTIONARY.md)
- [Data Gaps Report](database/DATA_GAPS.md)
- [Project Status & Development Coordination](PROJECT_STATUS.md)
- [AI Development Instructions](AGENTS.md)

## Known Issues & Pending Decisions

1. **Book details** still use the catalogue response while `GET /api/books/:id` returns `501`.
2. **`inStock` Discrepancy:** Legacy `Docs/api_contract.json` includes `inStock`, which conflicts with `BR-8` and is omitted from `packages/shared` and `openapi.yaml` pending team ratification.
3. **Missing Client Metadata (`DATA_GAPS.md`):** Authors and ISBNs are absent from publisher lists (`Editorial Board` is a temporary placeholder), 34 books lack standalone cover images, and `میری پہچان اردو 5` lacks a confirmed PKR price.
4. **Conditional Features Pending Confirmation:** Email ordering (`US-18`), Admin Panel (`US-19`), Chatbot (`US-20`), JazzCash/Easypaisa (`R09`), and Urdu localization remain excluded from V1 baseline.
