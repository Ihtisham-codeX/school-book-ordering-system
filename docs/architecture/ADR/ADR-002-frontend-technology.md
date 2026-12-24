# ADR-002: Frontend Technology (React 18 + Vite + TypeScript + CSS Variables)

- **Status:** Proposed
- **Context:** Sprint 1 produced a single-file HTML/CSS/JS prototype (`The Providers – A Book Delivery.html`), but V1 requires multi-route navigation (`BookDetailPage`), composable filters, and automated component testing.
- **Options Considered:** (1) Extend single-file vanilla JS; (2) React 18 + Vite + TypeScript + plain CSS tokens; (3) Next.js App Router.
- **Decision:** **React 18 + Vite + TypeScript** with plain CSS custom properties preserving the prototype's exact visual tokens.
- **Rationale:** Fast HMR, strong TypeScript safety with `packages/shared`, easy component testing (`@testing-library/react`), and lower complexity than Next.js SSR.
- **Trade-offs & Consequences:** Requires migrating prototype HTML/JS into React components; avoids CSS framework lock-in.
- **Reconsider If:** SEO server-rendering of individual book pages becomes a mandatory V2 requirement.
