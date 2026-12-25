# ADR-005: Cart State & Persistence (`localStorage` IDs/Quantities + Server Totals)

- **Status:** Proposed
- **Context:** `US-06–08` require cart persistence across navigation/refresh without storing stale prices (`R06`) or customer PII (`SRS §4`).
- **Options Considered:** (1) In-memory React state only (lost on refresh); (2) `localStorage` storing `{ bookId, quantity }[]` + server-computed `POST /api/cart/summary`; (3) Server-side DB cart sessions.
- **Decision:** Store **only** `{ bookId, quantity }[]` in `localStorage` (`providers-cart`), and compute line/grand totals via `POST /api/cart/summary`.
- **Rationale:** Survives accidental page refreshes, guarantees authoritative SQLite prices, and avoids unnecessary DB session tables.
- **Trade-offs & Consequences:** Cart total display makes a fast API call on item change (mitigated by optimistic quantity UI).
- **Reconsider If:** Offline-first cart calculation is required.
