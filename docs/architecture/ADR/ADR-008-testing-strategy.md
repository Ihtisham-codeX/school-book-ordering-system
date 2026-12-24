# ADR-008: Testing Strategy (Vitest + React Testing Library + Supertest + Playwright)

- **Status:** Proposed
- **Context:** `Test and Demo Record.xlsx` defines 35 test cases (0 run as of 15 Dec 2026), and DoD §2/§6 requires genuine automated and integration evidence before Sprint Review.
- **Options Considered:** (1) Manual testing only; (2) Vitest + RTL + Supertest + Playwright.
- **Decision:** **Vitest** (unit + React component + Supertest API/integration) + **Playwright** (E2E mobile/desktop) + real-phone WhatsApp UAT.
- **Rationale:** Native TypeScript/Vite support, fast execution in GitHub Actions CI, and direct traceability to `TC-01-01`–`TC-08-PV`.
- **Trade-offs & Consequences:** Requires initial test harness setup in Phase 1.
- **Reconsider If:** Time constraints force prioritizing API + E2E smoke tests over exhaustive component unit tests.
