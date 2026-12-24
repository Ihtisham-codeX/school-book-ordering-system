# Database Handover Guide – The Providers

> **Prepared by:** Database Architect & Backend Developer  
> **Target Consumers:** Nashra (Backend Lead / D02), Sauban (Backend API Dev), Mah Gul (Frontend Lead), Ihtisham (QA/Integration), Umar (SoS Coordinator)  

---

## 1. Initialization & Seed Loading

When `apps/api` is scaffolded, move/copy `database/` into `apps/api/data/` (or reference it directly):
1. **Initialize Schema:** Execute `database/schema.sql` against `theproviders.db` (via `sqlite3` or `better-sqlite3` `db.exec(fs.readFileSync('schema.sql', 'utf8'))`).
2. **Load Seed Data:** Parse `database/books.seed.json` (`data.books` array) and execute parameterized `INSERT OR REPLACE INTO books (...) VALUES (...)` inside a single SQLite transaction.
3. **Production Connection (`better-sqlite3`):**
   ```ts
   import Database from 'better-sqlite3';
   const db = new Database(process.env.DATABASE_PATH ?? './data/theproviders.db', {
     readonly: process.env.NODE_ENV === 'production',
   });
   ```

---

## 2. Database-to-API Field Mapping

| SQLite Column (`books`) | API JSON Field (`openapi.yaml`) | Notes |
|---|---|---|
| `id` | `id` | String primary key |
| `title` | `title` | Book title |
| `author` | `author` | Defaults to `'Editorial Board'` when client omits author |
| `publisher` | `publisher` | Publisher name |
| `class_grade` | `class` | **Renamed in SQL** to avoid JS reserved word `class` |
| `category` | `category` | Subject/category |
| `edition` | `edition` | Nullable |
| `price_pkr` | `price` | Integer PKR (never float) |
| `cover_url` | `coverUrl` | Nullable; frontend falls back to placeholder |
| `description` | `description` | Nullable |
| `isbn`, `created_at`, `updated_at` | *(not exposed)* | Internal/future fields |

---

## 3. Handling Incomplete Records

- `edition`, `isbn`, `cover_url`, `description` are nullable. Frontend must render `'Standard Edition'` or `'—'` when `edition` is `null` (`TC-05-05`) and `/images/book-placeholder.svg` when `coverUrl` is `null` (`TC-01-04`).
- `aq-pri-urdu-5` (blank price on Aquiline list) is isolated in `pendingPriceConfirmation` inside `books.seed.json` and is **not** seeded until confirmed by the client.

---

## 4. Team Integration & Dependency Closure

- **Nashra & Umar (`D02`):** Do **not** mark `D02` closed until Team A (Mah Gul) and Team B (Nashra, Sauban, Ihtisham) review and approve `schema.sql` and the removal of `inStock` from `Docs/api_contract.json`.
- **Sauban:** Implement `books.repository.ts` using the exact SQL patterns in `database/sample_queries.sql`.
- **Mah Gul:** Copy/optimize the 40 unique cover `.jpg` files from `Data/` into `apps/web/public/images/books/<id>.jpg` matching `cover_url` in `books.seed.json`.
- **Ihtisham:** Run `schema.sql` + seed + `sample_queries.sql` assertions in CI before Sprint Review.
