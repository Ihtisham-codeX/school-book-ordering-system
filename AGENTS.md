# AGENTS.md – AI Development Instructions (`The Providers`)

> **Scope:** Applies to all AI coding assistants (Antigravity, Claude Code, Codex, Cursor, Copilot, Gemini CLI, etc.) and all eight project members working on **The Providers – School Book Ordering System**.  
> **Note:** This file supersedes the legacy one-time `ANTIGRAVITY_ARCHITECTURE_PROMPT.md` setup prompt.  

---

## 1. Understand the Current Project State First

Before proposing or writing any code:
1. Read `PROJECT_STATUS.md` and `README.md` completely.
2. Run read-only Git checks (`git status --short`, `git branch -a`, `git log -n 10 --oneline`) to verify the active branch, local uncommitted work, and recent merges.
3. Inspect the target files in `apps/web/`, `apps/api/`, `packages/shared/`, and `database/` rather than assuming anything from memory.

---

## 2. Identify the Current Contributor & Respect Team Scope

Confirm which team member you are assisting and work strictly within their assigned scope unless explicitly instructed otherwise:

### Team A – Customer Experience & Frontend (`apps/web`)
- **Mah Gul Khan (SM A, Frontend Lead):** Catalogue grid (`US-01`), book details (`US-05`), layout/theme (`tokens.css`), component tests.
- **Muhammad Ahmad Cheema (Frontend Dev):** Search/filter/sort UI (`US-02`–`US-04`), cart state/drawer (`US-06`, `US-07`), customer form, notices, WhatsApp redirect & contact (`US-09`–`US-14`).
- **Hajra Masood (Client Liaison):** Client catalogue data (`D01`), `DATA_GAPS.md` follow-ups, written client approvals (`D03`, `D06`, `R09`), UAT.
- **Areeba Khalid (Docs & Trello):** Traceability, Trello sync, SPM evidence pack.

### Team B – Backend, QA & Coordination (`apps/api`, `database/`, `e2e/`)
- **Nashra Shakeel (SM B, Backend Lead):** SQLite schema (`D02`), filter logic (`US-03`), API contract governance (`D05`), Risk/Dependency logs.
- **Sauban Ahmad (Backend & API Dev):** Express REST endpoints (`US-01`–`US-05`, `US-08`, `US-11`), integer PKR pricing, Supertest suite.
- **Umar Javed (Chief SM, SoS Coordinator):** Scrum of Scrums coordination, dependency escalation; conditional Chatbot (`US-20`, blocked on `D03`).
- **Muhammad Ihtisham (Integration, QA & Deployment Lead):** Cross-team integration (`D10`), Playwright E2E (`e2e/`), QA verification, CI/CD & HTTPS deployment (`D06`).

---

## 3. Follow the Existing Architecture & Preserve Team Contributions

- **Stack:** React 18 + Vite 6 + TypeScript 5 (`apps/web`), Node.js 24 LTS + Express 4 + TypeScript 5 + `better-sqlite3` + Zod + Helmet (`apps/api`), SQLite 3 (`database/`), npm workspaces (`packages/shared`).
- **Do not** redesign the architecture, replace CSS tokens/branding, or reimplement another member's completed user stories without explicit request.
- **Strict V1 Scope Boundaries:** No Cash on Delivery (`BR-1`), no embedded payment gateway (`BR-3`), no customer accounts/login, no stock status display (`BR-8`), and no unapproved Admin (`US-19`) or Chatbot (`US-20`) features.

---

## 4. Manage Shared API & Database Contracts Carefully

- **Single Source of Truth:**
  - Types & Zod schemas: `packages/shared/src/` (run `npm run build -w @the-providers/shared` after any change).
  - REST API spec: `docs/architecture/openapi.yaml`.
  - Database schema & seed: `database/schema.sql` and `database/books.seed.json`.
- **Do not** duplicate types across `apps/web` and `apps/api`, and do **not** add customer, order, payment, or stock tables.
- Any change to `packages/shared` or `docs/architecture/openapi.yaml` requires review by **Mah Gul** (Team A Lead) and **Nashra** (Team B Lead) and must be logged in `PROJECT_STATUS.md`.
- All monetary values must remain **integer PKR** (`price_pkr`), computed server-side from SQLite.

---

## 5. Perform Focused Testing Without Hanging Processes

- Run tests in **non-watch mode** with bounded timeouts:
  - `npm run typecheck`
  - `npm run lint`
  - `npm test` (Vitest)
  - `npm run build`
- Never leave dev servers (`npm run dev`, `vite`) or watch processes running in the background. If a temporary server check is needed, start it, probe it, and terminate it cleanly in the same command.
- Do not reinstall `node_modules` unless dependencies actually changed.

---

## 6. Maintain `PROJECT_STATUS.md` & Scrum of Scrums Coordination

After completing meaningful development work:
1. Update `PROJECT_STATUS.md` (preserving existing structure and historical entries):
   - Record only verified code, test results, and Git state—never fabricate or overclaim completion.
   - Update individual progress, User Story statuses (`US-01`–`US-20`), resolved/new issues, shared contract changes, and add a dated row to **Daily Developer Updates Log**.
2. Escalate cross-team blockers (`D01`–`D10`) in `PROJECT_STATUS.md` for Scrum of Scrums visibility.

---

## 7. Protect Private Information & Sensitive Files

- **Zero Customer PII Persistence:** Customer `name`, `phone`, and `address` must remain strictly transient in React state and in-flight HTTPS requests—never written to SQLite, `localStorage`, `sessionStorage`, or server logs.
- **Never commit or expose:** `.env`, `database/*.db`, `*.zip`, `Data/` (raw client files/brochures/WhatsApp screenshots), or private SPM/client files under `Docs/` (`*.docx`, `*.xlsx`, `*.pptx`, `Docs/28 Client Evidence Log/`, `Docs/00 Additional Docs/`).

---

## 8. Manage Git Safely & Wait for Authorization

### Mandatory Feature Branch Policy
- The `main` branch is the shared integration branch.
- Developers must **not** normally implement features, bug fixes, or substantial documentation changes directly on `main`.
- Before starting an implementation task, inspect the current branch and Git status (`git status --short`, `git branch -a`).
- Synchronize the intended development base with the latest remote changes when authorized and safe.
- Create an appropriately named feature, fix, test, or documentation branch before modifying files:
  - `feature/us-05-book-details`
  - `feature/us-08-cart-summary`
  - `feature/us-11-whatsapp-orders`
  - `fix/catalogue-api`
  - `test/backend-integration`
  - `docs/agent-instructions`
- If already working on an appropriate feature branch, continue using it rather than creating unnecessary branches.
- Never switch branches in a manner that discards uncommitted changes.
- If uncommitted implementation changes already exist on `main`, preserve them and create a suitable feature branch from the current state where appropriate.
- Do **not** push directly to `main` unless the current user explicitly authorizes it and repository permissions allow it. Direct pushes to `main` are exceptional, even when only one developer is currently active.
- Feature changes must normally be integrated through reviewed pull requests.

### Git Safety & Authorization Rules
- **Never** run `git push --force`, `git reset --hard`, `git clean -fd`, bypass branch protection rules, or run destructive `git checkout` commands.
- **Wait for explicit user authorization** before running `git add`, `git commit`, `git push`, `git merge`, or opening a Pull Request.

---

## 9. Produce an Accurate Final Report

Report only file paths, symbol names, behaviors, command outputs, and test counts directly observed in the current session. Clearly distinguish verified results from deferred or unverified items, and list all local modified/untracked files accurately.
