# Contributing Guidelines – The Providers

## 1. Branching Strategy

Never commit directly to `main`. Always branch from the latest `main`:

```bash
git checkout main
git pull origin main
git checkout -b feature/us-02-title-search
```

### Branch Naming Conventions
- `feature/us-01-book-catalogue`
- `feature/us-02-title-search`
- `feature/us-03-book-filters`
- `feature/us-04-sorting`
- `feature/us-05-book-details`
- `feature/us-06-add-to-cart`
- `feature/us-07-cart-management`
- `feature/us-08-cart-calculations`
- `fix/catalogue-image-paths`

## 2. Local Setup

```bash
npm install
cp .env.example .env
npm run build -w @the-providers/shared
npm run db:seed
npm run dev
```

## 3. Updating Shared Contracts (`packages/shared` & `openapi.yaml`)

- Team A and Team B share types and Zod schemas from `@the-providers/shared`.
- Do **not** duplicate interfaces inside `apps/web` or `apps/api`.
- Any change to `packages/shared` or `docs/architecture/openapi.yaml` requires review by both **Mah Gul (Team A Lead)** and **Nashra (Team B Lead)**, followed by `npm run build -w @the-providers/shared`.

## 4. Commit Message Convention

```text
<type>(<story-or-scope>): <short imperative summary>
```

Examples:
- `feat(US-03): add publisher, class, and category query filters`
- `test(US-08): add integer PKR calculation unit tests`
- `fix(web): handle missing book cover fallback`

## 5. Verification Before Opening a Pull Request

Every PR must pass all local checks and GitHub Actions CI:

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
```

## 6. Pull Request, Peer Review & DoD

1. Push your feature branch: `git push -u origin feature/us-xx-...`
2. Open a Pull Request targeting `main` and link the User Story ID (`US-xx`).
3. Obtain at least **1 peer review** (cross-team review encouraged for API/UI changes).
4. Resolve merge conflicts locally via `git fetch origin && git merge origin/main` (never `git push --force` on shared branches).
5. Ensure Definition of Done criteria (acceptance criteria, tests, responsive check, no PII logging) are met before merging.
