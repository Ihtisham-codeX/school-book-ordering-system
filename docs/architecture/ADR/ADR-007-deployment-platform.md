# ADR-007: Deployment Platform (Single Node.js HTTPS PaaS – Render / Railway / cPanel Node)

- **Status:** Proposed (Pending Client Decision `D06`)
- **Context:** Contract §4 states the client pays for domain and hosting; `R07` flags a Deployment skill gap (`1/4`).
- **Options Considered:** (1) Render Web Service (free/starter) with automatic TLS; (2) Local cPanel Node.js hosting; (3) AWS EC2 / VPS.
- **Decision:** **Render Web Service** (for staging/demo and low-cost production) or client-supplied cPanel Node.js hosting, with HTTPS enforced.
- **Rationale:** Git-push auto-deploy and automatic Let's Encrypt TLS eliminate manual server administration (`R07`). Bundled read-only SQLite requires no paid DB add-on.
- **Trade-offs & Consequences:** Render's $0 free tier spins down after 15 minutes of inactivity (~30s cold start); upgrading to $7/mo or using local shared hosting removes cold starts.
- **Reconsider If:** Client provides existing shared hosting that lacks Node.js 20+ support (would require static-only fallback).
