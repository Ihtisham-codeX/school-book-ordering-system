# Data Dictionary – `books` Table

| Column | SQLite Type | Nullability | Default | Constraints & Validation | Example | API Field | Related User Stories |
|---|---|---|---|---|---|---|---|
| `id` | `TEXT` | `NOT NULL` | — | `PRIMARY KEY`, `length(trim(id)) > 0`, `id GLOB '[a-z0-9-]*'` | `'aq-hc-01'` | `id` | US-01, US-05, US-06 |
| `title` | `TEXT` | `NOT NULL` | — | `length(trim(title)) BETWEEN 1 AND 200` | `'Hello Computer! Book 1'` | `title` | US-01, US-02, US-04, US-05 |
| `author` | `TEXT` | `NOT NULL` | `'Editorial Board'` | `length(trim(author)) > 0` | `'Editorial Board'` | `author` | US-01, US-05 |
| `publisher` | `TEXT` | `NOT NULL` | — | `length(trim(publisher)) > 0` (Indexed) | `'Aquiline Publications'` | `publisher` | US-03, US-05 |
| `class_grade` | `TEXT` | `NOT NULL` | — | `length(trim(class_grade)) > 0` (Indexed) | `'1'`, `'Pre-School Step 1'` | `class` | US-03, US-05 |
| `category` | `TEXT` | `NOT NULL` | — | `length(trim(category)) > 0` (Indexed) | `'Computer'`, `'Mathematics'` | `category` | US-03, US-05 |
| `edition` | `TEXT` | `NULL` | `NULL` | Optional; UI shows fallback if `NULL` (`TC-05-05`) | `'SNC Edition'`, `'Revised Edition'` | `edition` | US-05 |
| `isbn` | `TEXT` | `NULL` | `NULL` | Optional; pending client data (`SRS §9 #1`) | `NULL` | *(internal/future)* | US-05 |
| `price_pkr` | `INTEGER` | `NOT NULL` | — | `typeof(price_pkr) = 'integer' AND price_pkr >= 0` (Indexed) | `400` | `price` | US-01, US-04, US-05, US-08 |
| `cover_url` | `TEXT` | `NULL` | `NULL` | Relative path `/images/books/<id>.jpg`; UI uses placeholder if `NULL` (`TC-01-04`) | `'/images/books/aq-hc-01.jpg'` | `coverUrl` | US-01, US-05 |
| `description` | `TEXT` | `NULL` | `NULL` | Optional summary | `NULL` | `description` | US-05 |
| `created_at` | `TEXT` | `NOT NULL` | `datetime('now')` | ISO-8601 UTC timestamp | `'2026-12-24 18:00:00'` | *(not exposed)* | — |
| `updated_at` | `TEXT` | `NOT NULL` | `datetime('now')` | ISO-8601 UTC timestamp | `'2026-12-24 18:00:00'` | *(not exposed)* | — |

---

## Indexes

| Index Name | Target | Purpose |
|---|---|---|
| `idx_books_publisher` | `books(publisher)` | Fast exact-match filtering by publisher (`FR-3` / `US-03`) |
| `idx_books_class_grade` | `books(class_grade)` | Fast exact-match filtering by class/grade (`FR-3` / `US-03`) |
| `idx_books_category` | `books(category)` | Fast exact-match filtering by category (`FR-3` / `US-03`) |
| `idx_books_price_pkr` | `books(price_pkr)` | Fast ascending/descending price sorting (`FR-4` / `US-04`) |
| `idx_books_title_lower` | `books(LOWER(title))` | Case-insensitive title sorting (`US-04`) and prefix/title lookups (`US-02`) |
