# 04 – Backend Architecture

> **Owner:** Team B – Nashra Shakeel (Backend Lead), Sauban Ahmad (Backend & API Developer)  
> **Scope:** `apps/api` (Node.js 24 + Express 4 + TypeScript + SQLite)  

---

## 1. Backend Necessity & Scope

Although a small catalogue could be served statically, a lightweight Express backend is **justified** by:
1. **Existing Team B Commitments:** `Docs/api_contract.json`, Dependency `D02` (DB schema), `D05` (API contract), and `D07–D09` (Sprint 2 endpoints).
2. **Server-Side Price Authority (`R06`):** `POST /api/cart/summary` and `POST /api/orders/whatsapp` compute line totals and grand totals exclusively from SQLite prices, preventing client-side price manipulation.
3. **Server-Side Search/Filter/Sort:** `GET /api/books` handles combined `q`, `publisher`, `class`, `category`, and `sort` queries in SQLite so Team A and Team B do not duplicate filtering/sorting logic.
4. **V2 Readiness:** Isolates future conditional features (`US-18` Email, `US-19` Admin, `US-20` Chatbot) behind clean service interfaces without rewriting the frontend.

---

## 2. Layered Module Architecture

```text
apps/api/src/
├── app.ts                    # Express app setup (helmet, cors, json, routes, static SPA, errorHandler)
├── server.ts                 # Entry point: initializes DB, binds PORT
├── config/
│   └── env.ts                # Validated environment variables (Zod)
├── db/
│   ├── connection.ts         # better-sqlite3 singleton (WAL/readonly in prod)
│   ├── migrations/
│   │   └── 001_init.sql      # books table & indexes
│   └── seed.ts               # Idempotent catalogue seeder from data/books.seed.json
├── middleware/
│   ├── validate.ts           # Zod request validation (query, params, body)
│   ├── rateLimit.ts          # express-rate-limit on /api/*
│   └── errorHandler.ts       # Centralized JSON error formatter (no stack traces in prod)
├── modules/
│   ├── books/
│   │   ├── books.routes.ts
│   │   ├── books.controller.ts
│   │   ├── books.service.ts
│   │   └── books.repository.ts
│   ├── cart/
│   │   ├── cart.routes.ts
│   │   ├── cart.controller.ts
│   │   └── cart.service.ts   # Integer PKR calculations
│   ├── orders/
│   │   ├── orders.routes.ts
│   │   ├── orders.controller.ts
│   │   └── orders.service.ts # WhatsApp message builder & wa.me URL encoder
│   └── config/
│       ├── config.routes.ts
│       └── config.controller.ts # Public store contact & branding config
└── utils/
    └── logger.ts             # Structured request logger (strictly strips PII)
```

---

## 3. Search, Filtering & Sorting Strategy

- **Decision:** **Server-side** execution in SQLite (`books.repository.ts`) via parameterized SQL queries.
- **Justification:** Eliminates duplicated logic between Team A and Team B, satisfies `TC-02-06`, `TC-03-07`, `TC-04-07` (UI results equal API results), and keeps client bundle minimal.
- **Rules:**
  - `q`: Case-insensitive partial match (`LOWER(title) LIKE LOWER(?)`). Trimmed; empty/whitespace-only returns full catalogue (`TC-02-05`).
  - `publisher`, `class`, `category`: Exact match, composable with `AND` (`TC-03-04`).
  - `sort`: Whitelisted map (`price_asc`, `price_desc`, `title_asc`, `title_desc`, default `id ASC`). Secondary tie-breaker `id ASC` guarantees stable ordering when prices are equal (`TC-04-06`).

---

## 4. Configuration, Logging & Security Controls

- **Store Config (`GET /api/config/contact`):** Reads `STORE_NAME`, `STORE_WHATSAPP`, `STORE_PHONE`, `STORE_EMAIL`, `STORE_CITY` from environment variables with verified defaults (`theproviderbooks@gmail.com`, `923324142051`, `0300-4286327`, `Lahore`).
- **PII Redaction:** `POST /api/orders/whatsapp` request bodies are **never** logged. `logger.ts` logs only HTTP method, path, status code, and latency.
- **Error Handling:** Operational errors return `{ "error": "<safe message>", "code": "<ERROR_CODE>" }` with `400`/`404`; unexpected errors return `500` without stack traces in production.
