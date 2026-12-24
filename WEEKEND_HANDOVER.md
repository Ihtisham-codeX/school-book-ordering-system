# Weekend Development Handover Guide

> **Date:** 25 December 2026  
> **Repository:** `https://github.com/Ihtisham-codeX/school-book-ordering-system`  
> **Published Branch:** `setup/project-scaffold` (PR / merge target: `main`)  

---

## 1. Current Project Status

- **Architecture & Database:** Complete and documented under `docs/architecture/` and `database/`.
- **Scaffold Foundation:** Complete on branch `setup/project-scaffold` (`apps/web`, `apps/api`, `packages/shared`, SQLite seed integration, 40 cover images synced, GitHub Actions CI workflow configured).
- **Verified So Far:**
  - `npm install` succeeded (`package-lock.json` generated).
  - `npm run build -w @the-providers/shared`, `npm run db:seed` (`74` books seeded, `1` pending-price book excluded), `npm run typecheck`, `npm run lint`, `npm test` (`8/8` Vitest tests across `shared`, `api`, `web`), and `npm run build` passed.
  - Compiled Express backend (`NODE_ENV=production`) responded `200 OK` on `/api/health`, `/api/books`, `/`, and `/images/books/aq-hc-01.jpg`.
- **Deferred / Pending Verification:**
  - Vite dev server (`npm run dev:web` / `http://localhost:5173`) live proxy verification (`GET /api/books` through dev proxy).
  - Production database overwrite guard (`NODE_ENV=production npm run db:seed` CLI exit check).
  - `npm run format:check` and Playwright E2E suite (`npm run test:e2e`, pending E2E test authoring by Ihtisham).
  - GitHub Actions CI run on `setup/project-scaffold`.
- **Default Branch Availability:** `setup/project-scaffold` is **not** yet merged into `main` until Ihtisham reviews and merges the branch/PR.

---

## 2. Getting Started Over the Weekend

Pull and branch from `setup/project-scaffold` (or `main` once Ihtisham merges it):

```bash
git clone https://github.com/Ihtisham-codeX/school-book-ordering-system.git
cd school-book-ordering-system
git fetch origin
git checkout setup/project-scaffold
# Once merged into main, use:
# git checkout main && git pull origin main

npm install
cp .env.example .env
npm run build -w @the-providers/shared
npm run db:seed
npm run dev
```

- **Frontend Dev URL:** `http://localhost:5173`
- **Backend API Base URL:** `http://localhost:3000/api`
- **Health Check:** `http://localhost:3000/api/health`

---

## 3. Team & Individual Responsibilities

### Team A – Customer Experience and Frontend (`apps/web`)
- **Mah Gul Khan (SM A / Frontend Lead):** Full catalogue hero & grid (`US-01`), `BookDetailPage` (`US-05`), prototype CSS polish, component tests.
- **Muhammad Ahmad Cheema (Frontend Dev):** `SearchBar` (`US-02`), `FilterBar` (`US-03`), `SortSelect` (`US-04`), `CartContext` + `CartDrawer` (`US-06`, `US-07`), `CustomerForm` + `OrderNotices` + WhatsApp redirect (`US-09`–`US-14`).
- **Hajra Masood (Client Liaison):** Resolve `database/DATA_GAPS.md` items (missing 34 covers, `aq-pri-urdu-5` price, author/ISBN confirmation, WhatsApp/voice phone confirmation, hosting `D06`).
- **Areeba Khalid:** Keep Trello, traceability, and `Evidence Pack Index.xlsx` updated.

### Team B – Backend & QA (`apps/api`, `database/`)
- **Nashra Shakeel (SM B / Backend Lead):** Ratify `D02` schema & `D05` contract (`inStock` removal), filter query logic (`US-03` `/api/books/filters`), Risk/Dependency tracking.
- **Sauban Ahmad (Backend Dev):** Implement `GET /api/books` search/filter/sort (`US-02`, `US-03`, `US-04`), `GET /api/books/:id` (`US-05`), `POST /api/cart/summary` (`US-08`), `POST /api/orders/whatsapp` (`US-11`), and Supertest tests.
- **Umar Javed (Chief SM):** Coordinate SoS updates; keep Chatbot (`US-20`) paused unless `D03` written approval arrives.
- **Muhammad Ihtisham (QA, Integration & Deployment):** Review & merge `setup/project-scaffold` → `main`, verify deferred dev-server/Playwright E2E tests (`e2e/`), execute `Test and Demo Record.xlsx`, prepare HTTPS deployment (`D06`).

---

## 4. Shared Contracts, Integration Dependencies & Open Decisions

- **Shared Types & Zod Schemas:** `packages/shared/src/` (rebuild with `npm run build -w @the-providers/shared` after edits).
- **OpenAPI Spec:** [docs/architecture/openapi.yaml](docs/architecture/openapi.yaml)
- **Database Package:** [database/schema.sql](database/schema.sql), [database/books.seed.json](database/books.seed.json), [database/sample_queries.sql](database/sample_queries.sql), [database/DATABASE_HANDOVER.md](database/DATABASE_HANDOVER.md), [database/DATA_GAPS.md](database/DATA_GAPS.md)
- **Open Decisions:**
  1. Team ratification of removing `inStock` from legacy `Docs/api_contract.json` (`BR-8`).
  2. Client confirmation of `aq-pri-urdu-5` price, `'Editorial Board'` author placeholder, and 34 missing covers (`database/DATA_GAPS.md`).
  3. Written client confirmation on `US-18` (Email), `US-19` (Admin), `US-20` (Chatbot), and `R09` (JazzCash/Easypaisa).

---

## 5. Feature Branches, Testing & Pull Requests

Always create short-lived story branches from `setup/project-scaffold` (until merged) or `main` (after merge):

```bash
git checkout -b feature/us-02-title-search
```

Run checks before pushing:

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
```

Push and open a PR targeting `main` with the User Story ID in the title/description (`feat(US-02): ...`). Do **not** commit `.env`, `*.db`, `*.zip`, or private client evidence files.
