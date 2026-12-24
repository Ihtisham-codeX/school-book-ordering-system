# 01 – Technology Stack Selection & Justification

> **Document Status:** Proposed Architecture Recommendation  
> **Project:** The Providers – Book Ordering Website  

---

## 1. Decision Drivers & Constraints

Before evaluating technologies, the following verified project constraints were established:
- **Team Profile:** 8 BSCS 5th-semester students (UET Lahore), split into Team A (Frontend/CX) and Team B (Backend/QA/SoS). Deployment proficiency is rated `1/4` (skill gap R07).
- **Environment Verified:** `Node.js v24.15.0`, `npm 11.12.1`, `Git 2.46.0` are available locally.
- **Budget & Cost:** Contract fee is PKR 15,000; client pays domain/hosting directly (Contract §4–5). Ongoing hosting cost must be **near-zero** (PKR 0 or minimal shared/free-tier compatible).
- **Catalogue Scale:** Small-to-medium local school book catalogue (41 books currently in `Data/`, expected 100–1,000 titles in V1).
- **Backend & Privacy Constraints:** No customer accounts, no persistent storage of customer PII (SRS §4), no payment gateway, no order database required. However, Team B has defined a REST API contract (`Docs/api_contract.json`) and dependencies (`D02`, `D05`, `D07`, `D08`, `D09`) for catalogue, search/filter/sort, and server-verified cart calculation (`R06`).
- **Timeline:** SoS Phase-I Evaluation on 28 Dec 2026; Launch target 01 Jan 2027 (Open House 4–5 Jan 2027).

---

## 2. Candidate Architecture & Stack Approaches

Three realistic approaches were evaluated:

1. **Option 1 – Static Client-Rendered SPA (React + Vite + TypeScript + Static JSON)**
   - *Description:* Pure frontend app loading a bundled/static `books.json` file. No backend server, no database.
   - *Pros:* Zero server maintenance, free static hosting (Cloudflare Pages / Netlify), fastest possible TTFB.
   - *Cons:* Bypasses `Docs/api_contract.json`, `D02` (DB schema), `D05` (API contract), and `D07–D09`; leaves Team B's backend developers without an API/DB deliverable for academic evaluation; requires full refactor if V2 Admin Panel (`US-19`) is approved.

2. **Option 2 – Modular Monolith: React + Vite + TypeScript (Frontend) + Node.js/Express + TypeScript + SQLite (Backend)** *(Recommended)*
   - *Description:* Single repository (npm workspaces) with a React + Vite SPA frontend and a lightweight Node.js + Express REST API backed by a local SQLite database (`better-sqlite3`). In production, Express serves both `/api/*` endpoints and the compiled Vite static `dist/` bundle from a single deployable unit.
   - *Pros:* Implements `Docs/api_contract.json` 1:1; clear Team A / Team B separation via shared TypeScript/Zod contracts; zero external database hosting cost (SQLite is a single file); single-process deployment eliminates CORS headaches in production; clean upgrade path to V2 Admin Panel (`US-19`).
   - *Cons:* Requires a Node.js host (e.g., Render, Railway, Fly.io, or shared cPanel/VPS with Node support) rather than static-only hosting.

3. **Option 3 – Full-Stack SSR Framework (Next.js App Router + Prisma + Managed PostgreSQL)**
   - *Description:* Next.js monolith deployed on Vercel with managed cloud PostgreSQL (e.g., Neon/Supabase).
   - *Pros:* Unified SSR + API routes, strong TypeScript ecosystem.
   - *Cons:* Higher learning curve for students familiar with HTML/JS and REST APIs; managed PostgreSQL adds external account/connection-string complexity and potential free-tier pause/cost risks; SSR is unnecessary for a small catalogue where SEO/SSR complexity slows Sprint 2–3 delivery.

---

## 3. Weighted Decision Matrix

Weights (1–5) reflect the project's academic deadline, student skill profile, PKR 15,000 budget, and existing artifacts. Scores are 1 (Poor) to 5 (Excellent).

| Criterion | Weight | Option 1: Static SPA + JSON | Option 2: React/Vite + Express + SQLite | Option 3: Next.js + Prisma + Postgres |
|---|---|---|---|---|
| **Compatibility with existing artifacts (`api_contract.json`, D02/D05)** | 5 | 1 (5) | **5 (25)** | 3 (15) |
| **Compatibility with team skills (BSCS 5th sem)** | 5 | 5 (25) | **5 (25)** | 3 (15) |
| **Development speed for 28-Dec / 01-Jan deadline** | 5 | 5 (25) | **4 (20)** | 3 (15) |
| **Team A ↔ Team B parallel integration** | 4 | 2 (8) | **5 (20)** | 3 (12) |
| **Hosting cost (PKR 0 / low recurring cost)** | 4 | 5 (20) | **4 (16)** | 3 (12) |
| **Deployment simplicity (given skill gap R07)** | 4 | 5 (20) | **4 (16)** | 3 (12) |
| **Maintainability & client handover** | 3 | 4 (12) | **4 (12)** | 3 (9) |
| **Testability (unit, API, E2E)** | 4 | 3 (12) | **5 (20)** | 4 (16) |
| **Security & privacy compliance** | 4 | 5 (20) | **5 (20)** | 4 (16) |
| **Scalability for small local business** | 2 | 3 (6) | **5 (10)** | 5 (10) |
| **Weighted Total** | **40** | **153 / 200** | **184 / 200** | **132 / 200** |

---

## 4. Recommended Technology Stack Specification

### 4.1 Frontend Layer (Team A)
- **Language:** TypeScript 5.x (strict mode)
- **Framework:** React 18+
- **Build Tool:** Vite 6.x
- **Styling:** Plain CSS with CSS Custom Properties (preserving the exact `#f7efe4` / `#141c2e` / `#b8895a` design tokens and `Cormorant Garamond` + `Figtree` typography from `The Providers – A Book Delivery.html`) + responsive CSS Grid/Flexbox. *(Avoids Tailwind/UI-kit overhead while keeping full fidelity with the approved prototype.)*
- **Routing:** React Router v7 (lightweight client routing: `/`, `/books/:id`, `/contact`, with 404 fallback)
- **State Management:** React Context + `useReducer` for Cart state (persisted in `sessionStorage` or `localStorage` for cart items only—**never** customer PII) + URL search params for search/filter/sort state.
- **Validation & Schemas:** Shared Zod schemas (`packages/shared`) for customer form validation.
- **HTTP Client:** Native `fetch` wrapper (`src/api/client.ts`) typed against shared contracts.

### 4.2 Backend Layer (Team B)
- **Runtime & Language:** Node.js 24 LTS + TypeScript 5.x
- **Framework:** Express 4.x (stable, minimal, widely understood)
- **Validation:** Zod (query parameters, path IDs, POST bodies)
- **Security Middleware:** `helmet` (CSP, HSTS, X-Content-Type-Options), `cors` (dev only), `express-rate-limit` (API protection)
- **Architecture:** Layered Modular Monolith (`routes → controllers → services → repositories`)

### 4.3 Database & Catalogue Storage Layer (Team B)
- **Database:** SQLite 3 via `better-sqlite3` (synchronous, zero-config, fast in-process reads, single `.db` file)
- **Schema & Migrations:** Plain SQL migration scripts (`001_init.sql`) + deterministic seed script (`seed.ts`) importing from a validated `books.json` / CSV master catalogue.
- **Monetary Representation:** Integer PKR (`INTEGER`, e.g. `1250` = Rs 1,250). Zero floating-point arithmetic.
- **Privacy:** **Zero** customer, order, or payment tables in V1.

### 4.4 Image & Asset Storage
- **Storage:** Static WebP/JPG assets served from `public/images/books/<book-id>.jpg` (converted/renamed from `Data/`), plus a single SVG/JPG placeholder (`/images/book-placeholder.svg`) for missing covers (`TC-01-04`).
- **Optimization:** Resize covers to ~400×533px (3:4 aspect ratio, <60 KB each) and replace the prototype's 170 KB inline base64 logo strings with cached static files.

### 4.5 Testing Stack (Team B – Ihtisham + Both Teams)
- **Unit & Component Tests:** Vitest + `@testing-library/react` + `jsdom`
- **API & Integration Tests:** Vitest + `supertest` (against an in-memory or temporary SQLite test DB)
- **End-to-End (E2E) Tests:** Playwright (Chromium + mobile viewport emulation)
- **Linting & Formatting:** ESLint + Prettier + `tsc --noEmit`

### 4.6 DevOps & Hosting
- **Package Manager:** `npm` (workspaces: `apps/web`, `apps/api`, `packages/shared`)
- **CI/CD:** GitHub Actions (run `typecheck`, `lint`, `test`, `build` on every PR)
- **Production Hosting:** Single-service PaaS supporting Node.js + HTTPS (e.g., **Render** Web Service, **Railway**, or **cPanel Node.js** if client buys local PK hosting), with Cloudflare DNS/HTTPS proxy if needed. Because V1 SQLite is read-only catalogue data bundled in the build/repo, it requires **no paid managed database** and survives ephemeral container restarts cleanly.

---

## 5. Key Assumptions & Risks
- **Assumption:** V1 catalogue remains read-only until Admin Panel (`US-19`) is formally approved; updates are done by updating the seed file and redeploying.
- **Risk Mitigation:** Using a single Express server to serve `apps/web/dist` + `/api/*` eliminates CORS bugs and halves deployment complexity for Ihtisham (`R07`).
