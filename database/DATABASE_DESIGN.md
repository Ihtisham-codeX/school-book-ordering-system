# Database Design – The Providers (Version 1)

> **Owner:** Nashra Shakeel (Team B – Backend Lead, Dependency `D02`)  
> **Target Runtime:** SQLite 3 (`better-sqlite3` in Node.js 24 / Express 4)  
> **Status:** Standalone Database Package Ready for Review  

---

## 1. Design Rationale: Single `books` Table

Version 1 retains a **single-table (`books`) SQLite 3 design** as recommended in [05_DATA_ARCHITECTURE.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/05_DATA_ARCHITECTURE.md):

1. **Catalogue Scale:** Actual client data in `Data/` comprises ~70 titles across 3 publishers (`Aquiline Publications`, `Gleam Publications`, `Kingstone Publisher's`). Even if expanded to 1,000 titles, a single indexed SQLite table serves filtered/sorted queries in <1 ms.
2. **No Admin CRUD in V1:** `US-19` (Admin Panel) is `PENDING CONFIRMATION` and excluded from V1. Separate `publishers`, `categories`, or `classes` lookup tables would add unnecessary joins when `GET /api/books/filters` can cleanly run `SELECT DISTINCT` over indexed columns.
3. **Zero PII & Zero Transactional Tables:** Per `SRS §4`, `Contract §9.2`, and `BR-3`–`BR-8`, customer details (`name`, `phone`, `address`) are transient, payments occur on WhatsApp, carts live in browser `localStorage` (`{ bookId, quantity }[]`), and stock status is never shown (`BR-8`). Therefore, `customers`, `orders`, `payments`, `carts`, and `inventory` tables are **explicitly excluded**.

---

## 2. Monetary Representation

- All prices are stored in **`price_pkr INTEGER NOT NULL`** with `CHECK (typeof(price_pkr) = 'integer' AND price_pkr >= 0)`.
- Actual price lists (`Aquiline 2025-26` and `Gleam & Kingstone 2026-27`) use whole Pakistani Rupees (e.g., `380`, `400`, `665`, `740`). Integer storage eliminates floating-point rounding errors during `unitPrice * quantity` and `SUM(lineTotal)` calculations.

---

## 3. Column Naming & API Contract Alignment

- **Database:** `snake_case` (`class_grade`, `price_pkr`, `cover_url`, `created_at`, `updated_at`).
- **API (`openapi.yaml`):** `camelCase` (`class`, `price`, `coverUrl`).
- **Discrepancy Note (`Docs/api_contract.json` vs. `BR-8`):** `Docs/api_contract.json` includes `"inStock": true`, which violates `BR-8` (*"The website does not show in-stock or out-of-stock status"*). `schema.sql` intentionally omits any stock column; Team A & B must formally ratify removing `inStock` from `Docs/api_contract.json`.

---

## 4. Maintainability & V2 Upgrade Path

- **Deterministic Rebuilds:** `theproviders.db` is generated from `books.seed.json` via `schema.sql`, making backups and rollbacks trivial via Git.
- **V2 Evolution:** If `US-19` (Admin Panel) is approved in V2, `publisher`, `category`, and `class_grade` can be normalized into lookup tables with foreign keys without changing the public `GET /api/books` response shape.
