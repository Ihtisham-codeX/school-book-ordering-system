# ADR-004: Catalogue Data Storage (SQLite 3 + Integer PKR)

- **Status:** Proposed
- **Context:** Catalogue has 41 books in `Data/` (expected <1,000 in V1), read-only in V1, with `D02` requiring an approved DB schema and `R06` requiring accurate PKR prices.
- **Options Considered:** (1) Static JSON file only; (2) SQLite 3 (`better-sqlite3`) seeded from `books.seed.json`; (3) Managed cloud PostgreSQL.
- **Decision:** **SQLite 3** with a single indexed `books` table and integer `price_pkr`.
- **Rationale:** Zero recurring DB hosting cost, zero external DB credentials/outages, deterministic rebuilds from Git, and exact integer PKR math (no floating-point errors).
- **Trade-offs & Consequences:** In V1, catalogue updates require updating `books.seed.json` and redeploying.
- **Reconsider If:** Conditional Admin Panel (`US-19`) is approved and deployed on an ephemeral serverless host without persistent disk (in which case migrate to Turso/LibSQL or PostgreSQL).
