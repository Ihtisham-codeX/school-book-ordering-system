# ADR-003: Backend Necessity & Technology (Node.js 24 + Express 4 + TypeScript)

- **Status:** Proposed
- **Context:** `Docs/api_contract.json`, `D05`, and `D07–D09` define a REST API for books, filters, cart calculation, and WhatsApp order formatting. `Node.js v24.15.0` is installed locally.
- **Options Considered:** (1) No backend (client-side JSON only); (2) Node.js 24 + Express 4 + TypeScript; (3) Python FastAPI / Django.
- **Decision:** **Node.js 24 + Express 4 + TypeScript**.
- **Rationale:** Full-stack TypeScript sharing Zod schemas with React (`packages/shared`), implements `api_contract.json` 1:1, and keeps all 8 developers in one language ecosystem.
- **Trade-offs & Consequences:** Express requires explicit Zod validation middleware (`validate.ts`) and `helmet` security headers.
- **Reconsider If:** Team B lacks Node/TypeScript familiarity and PO approves a static-only architecture.
