-- The Providers – Book Ordering Website (Version 1)
-- Standalone SQLite 3 Schema
-- Strictly aligned with SRS_The_Providers.docx (FR-1..FR-8, BR-8, §4 Privacy)
-- and docs/architecture/05_DATA_ARCHITECTURE.md.
--
-- Scope Rules:
--   1. Public catalogue only (single `books` table).
--   2. NO customer, order, cart, payment, inventory/stock, or admin tables in V1.
--   3. All monetary prices stored as non-negative INTEGER PKR (no floats).

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS books (
    id          TEXT    PRIMARY KEY
                        CHECK (length(trim(id)) > 0 AND id GLOB '[a-z0-9-]*'),
    title       TEXT    NOT NULL
                        CHECK (length(trim(title)) BETWEEN 1 AND 200),
    author      TEXT    NOT NULL DEFAULT 'Editorial Board'
                        CHECK (length(trim(author)) > 0),
    publisher   TEXT    NOT NULL
                        CHECK (length(trim(publisher)) > 0),
    class_grade TEXT    NOT NULL
                        CHECK (length(trim(class_grade)) > 0),
    category    TEXT    NOT NULL
                        CHECK (length(trim(category)) > 0),
    edition     TEXT    NULL,
    isbn        TEXT    NULL,
    price_pkr   INTEGER NOT NULL
                        CHECK (typeof(price_pkr) = 'integer' AND price_pkr >= 0),
    cover_url   TEXT    NULL,
    description TEXT    NULL,
    created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
    updated_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- Indexes supporting FR-2 (title search), FR-3 (filters), FR-4 (sorting)
CREATE INDEX IF NOT EXISTS idx_books_publisher   ON books(publisher);
CREATE INDEX IF NOT EXISTS idx_books_class_grade ON books(class_grade);
CREATE INDEX IF NOT EXISTS idx_books_category    ON books(category);
CREATE INDEX IF NOT EXISTS idx_books_price_pkr   ON books(price_pkr);
CREATE INDEX IF NOT EXISTS idx_books_title_lower ON books(LOWER(title));
