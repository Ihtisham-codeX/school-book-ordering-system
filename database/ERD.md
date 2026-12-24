# Entity Relationship Diagram – The Providers (V1)

Matches [schema.sql](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/database/schema.sql) exactly. Version 1 contains a single `books` entity; no customer, order, payment, or inventory tables exist.

```mermaid
erDiagram
    BOOKS {
        TEXT id PK "Unique lowercase slug/ID (e.g. aq-hc-01)"
        TEXT title "Book title (NOT NULL, 1-200 chars)"
        TEXT author "Author or 'Editorial Board' (NOT NULL)"
        TEXT publisher "Publisher name (NOT NULL, Indexed)"
        TEXT class_grade "Class/Grade/Step (NOT NULL, Indexed)"
        TEXT category "Subject/Series (NOT NULL, Indexed)"
        TEXT edition "Edition string (NULLABLE)"
        TEXT isbn "ISBN (NULLABLE)"
        INTEGER price_pkr "Whole PKR >= 0 (NOT NULL, Indexed)"
        TEXT cover_url "Relative cover path (NULLABLE)"
        TEXT description "Optional description (NULLABLE)"
        TEXT created_at "UTC timestamp (NOT NULL)"
        TEXT updated_at "UTC timestamp (NOT NULL)"
    }
```
