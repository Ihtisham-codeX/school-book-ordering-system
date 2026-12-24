# 05 – Data & Database Architecture

> **Owner:** Team B – Nashra Shakeel (Backend Lead, Dependency D02)  
> **Database:** SQLite 3 (`better-sqlite3`)  

---

## 1. Storage Decision & Privacy Compliance

- **Decision:** Use a single **SQLite 3** database (`theproviders.db`) containing **only** the public book catalogue.
- **Strict V1 Privacy Rule (SRS §4, Contract §9.2):** There are **no** `customers`, `orders`, `payments`, or `cart_sessions` tables in V1. Customer personal information is transient and never persisted.
- **Why Single `books` Table vs. Normalized Lookup Tables:** For a 41–1,000 book school catalogue with no admin CRUD in V1, storing `publisher`, `class_grade`, and `category` as indexed text columns on `books` avoids multi-table joins, simplifies `GET /api/books/filters` (`SELECT DISTINCT ...`), and makes JSON/CSV seeding trivial. *(If V2 Admin Panel US-19 is approved, `publishers` and `categories` can be normalized without breaking the API.)*

---

## 2. Logical & Physical Schema (`001_init.sql`)

```sql
CREATE TABLE IF NOT EXISTS books (
  id          TEXT PRIMARY KEY,                  -- e.g., 'aq-hc-01'
  title       TEXT NOT NULL,                     -- e.g., 'Hello Computer! Book 1'
  author      TEXT NOT NULL DEFAULT 'Editorial Board',
  publisher   TEXT NOT NULL,                     -- e.g., 'Aquiline Publications'
  class_grade TEXT NOT NULL,                     -- e.g., '1', 'Pre-School Step 1'
  category    TEXT NOT NULL,                     -- e.g., 'Computer', 'Mathematics', 'Urdu'
  edition     TEXT,                              -- Nullable per TC-05-05
  isbn        TEXT,                              -- Nullable (SRS §9 #1)
  price_pkr   INTEGER NOT NULL CHECK (price_pkr >= 0), -- Integer PKR only (no floats)
  cover_url   TEXT,                              -- e.g., '/images/books/aq-hc-01.jpg' (nullable per TC-01-04)
  description TEXT,                              -- Optional
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_books_publisher   ON books(publisher);
CREATE INDEX IF NOT EXISTS idx_books_class_grade ON books(class_grade);
CREATE INDEX IF NOT EXISTS idx_books_category    ON books(category);
CREATE INDEX IF NOT EXISTS idx_books_price_pkr   ON books(price_pkr);
CREATE INDEX IF NOT EXISTS idx_books_title_lower ON books(LOWER(title));
```

### Entity Relationship Diagram (Mermaid)
```mermaid
erDiagram
    BOOKS {
        TEXT id PK "Unique book slug/ID (e.g. bk-001)"
        TEXT title "Book title (NOT NULL)"
        TEXT author "Author or Editorial Board (NOT NULL)"
        TEXT publisher "Publisher name (NOT NULL, Indexed)"
        TEXT class_grade "Class or Grade level (NOT NULL, Indexed)"
        TEXT category "Subject/Category (NOT NULL, Indexed)"
        TEXT edition "Edition string (Nullable)"
        TEXT isbn "ISBN-10/13 (Nullable)"
        INTEGER price_pkr "Price in whole PKR >= 0 (NOT NULL, Indexed)"
        TEXT cover_url "Relative path to cover image (Nullable)"
        TEXT description "Optional book summary"
        TEXT created_at "ISO-8601 timestamp"
        TEXT updated_at "ISO-8601 timestamp"
    }
```

> **Note:** No `in_stock` column is exposed to the public API or UI per **BR-8** (*"The website does not show in-stock or out-of-stock status"*).

---

## 3. Data Dictionary & Validation Rules

| Column | Type | Required | Constraints / Validation |
|---|---|---|---|
| `id` | `TEXT` | Yes | Primary Key, lowercase alphanumeric + hyphens (`^[a-z0-9-]+$`) |
| `title` | `TEXT` | Yes | Non-empty trimmed string (1–200 chars) |
| `author` | `TEXT` | Yes | Non-empty string; defaults to `'Editorial Board'` if omitted by publisher |
| `publisher` | `TEXT` | Yes | Trimmed publisher name (used in `FR-3` filter) |
| `class_grade` | `TEXT` | Yes | Trimmed grade/step string (mapped to JSON field `class`) |
| `category` | `TEXT` | Yes | Trimmed subject/series name |
| `edition` | `TEXT` | No | Nullable; UI shows `'Standard Edition'` or `'—'` when null (`TC-05-05`) |
| `price_pkr` | `INTEGER` | Yes | Non-negative integer PKR (`Math.round` not needed; no paisa) |
| `cover_url` | `TEXT` | No | Relative URL `/images/books/<id>.jpg`; UI falls back to placeholder (`TC-01-04`) |

---

## 4. Catalogue Import, Image Mapping & Maintenance

1. **Source Data (`Data/`):** The 41 `.jpg` cover files in `Data/` (`Aquiline pre school series`, `Aquiline Publications`, `Gleam publications`) and prices from `WhatsApp Image 2026-12-19 at 4.40.17 PM.jpeg` + `Gleam and Kingstone Publisher's Broucher 2026-27.pdf` are normalized into `apps/api/data/books.seed.json`.
2. **Duplicate Detection:** `seed.ts` validates all records with Zod before inserting (`INSERT OR REPLACE`), rejecting duplicate `id`s or negative/non-integer `price_pkr`.
3. **Cover Images:** Copied/optimized into `apps/web/public/images/books/<id>.jpg` (ASCII filenames, avoiding Urdu/space URL encoding issues).
4. **Backup & Recovery:** Because `books.seed.json` is version-controlled in Git, the entire SQLite database can be deterministically rebuilt in <1 second via `npm run db:seed`.
