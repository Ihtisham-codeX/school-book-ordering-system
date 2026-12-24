# 11 – Repository Structure & Git Workflow

> **Current State:** No `.git` repository initialized (`Test-Path .git` = `False`). Source code consists of `The Providers – A Book Delivery.html` at root.  

---

## 1. Proposed Monorepo Directory Tree

Adapts the existing workspace cleanly, keeping PMI documentation (`Docs/`) and raw client assets (`Data/`) untouched while organizing application code in npm workspaces:

```text
TheProviders/
├── .github/
│   └── workflows/
│       └── ci.yml                 # Lint, typecheck, unit/API tests, build
├── apps/
│   ├── web/                       # Team A: React 18 + Vite + TypeScript SPA
│   │   ├── public/images/books/   # Optimized book cover JPGs + placeholder SVG
│   │   ├── src/
│   │   │   ├── api/               # Typed fetch client
│   │   │   ├── components/        # catalogue/, cart/, layout/
│   │   │   ├── context/           # CartContext
│   │   │   ├── pages/             # HomePage, BookDetailPage, NotFoundPage
│   │   │   └── styles/            # tokens.css (prototype palette & fonts)
│   │   ├── tests/                 # Vitest + RTL component tests
│   │   └── package.json
│   └── api/                       # Team B: Express 4 + TypeScript + SQLite
│       ├── data/
│       │   ├── books.seed.json    # Master normalized catalogue (from Data/)
│       │   └── theproviders.db    # Generated SQLite DB (gitignored or built in CI)
│       ├── src/
│       │   ├── config/            # Zod env config
│       │   ├── db/                # SQLite connection, migrations, seed.ts
│       │   ├── middleware/        # validate, rateLimit, errorHandler
│       │   └── modules/           # books/, cart/, orders/, config/
│       ├── tests/                 # Vitest + Supertest API/integration tests
│       └── package.json
├── packages/
│   └── shared/                    # Shared TypeScript interfaces & Zod schemas
│       ├── src/index.ts           # Book, CartItem, OrderRequest, ErrorResponse
│       └── package.json
├── e2e/                           # Ihtisham: Playwright E2E tests
├── docs/
│   └── architecture/              # Technical architecture suite & ADRs
├── Data/                          # Existing raw client assets (untouched)
├── Docs/                          # Existing PMI/SoS documentation (untouched)
├── The Providers – A Book Delivery.html  # Historical Sprint 1 prototype (preserved)
├── .env.example
├── .gitignore
├── package.json                   # npm workspaces root
└── tsconfig.base.json
```

---

## 2. Practical Git Workflow for 8 Members

To avoid complex GitFlow overhead while protecting `main` for academic demos:
- **Branches:**
  - `main`: Always deployable, protected (requires PR + CI pass + 1 peer review).
  - Short-lived feature branches named by User Story & owner: `feat/us-01-catalogue-grid-mahgul`, `feat/us-02-search-api-sauban`, `fix/us-08-cart-totals-ihtisham`.
- **Shared Contract Rule (`packages/shared` & `openapi.yaml`):** Any change to shared types requires approval from **1 Team A lead (Mah Gul)** and **1 Team B lead (Nashra)**.
- **Commit Convention:** `<type>(<story-id>): <short summary>` (e.g., `feat(US-03): add combined publisher/class/category filter`).
- **Release Tags:** `v0.2.0-sprint2`, `v0.3.0-sprint3`, `v1.0.0-release`.
- **SoS Evaluation Evidence:** Every member's PRs and commits map directly to their assigned User Story IDs (`EV-23`).
