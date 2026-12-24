# ADR-001: Overall Architecture Pattern (Layered Modular Monolith)

- **Status:** Proposed
- **Context:** An 8-member student team (Team A Frontend, Team B Backend) must deliver a reliable, low-cost V1 book-ordering website by 01 Jan 2027.
- **Options Considered:** (1) Static SPA with no backend; (2) Layered Modular Monolith (React SPA + Express REST API + SQLite in one deployable unit); (3) Microservices / separate deployments.
- **Decision:** Adopt a **Layered Modular Monolith** (`apps/web` + `apps/api` + `packages/shared`) served from a single Node.js/Express process in production.
- **Rationale:** Satisfies `Docs/api_contract.json` and `D02`/`D05` without distributed-system overhead, eliminates production CORS issues, and simplifies deployment (`R07`).
- **Trade-offs & Consequences:** Requires a Node.js host rather than static-only hosting; easy to split later if traffic ever demands it.
- **Reconsider If:** Client demands zero-server static hosting and Team B's backend scope is formally dropped by the PO.
