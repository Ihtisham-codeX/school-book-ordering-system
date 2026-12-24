# 14 – Architecture Risks, Discrepancies & Open Decisions

---

## 1. Technical Risks Linked to Project Risk Register

| Risk ID | Architectural / Technical Risk | Severity | Mitigation in Architecture | Owner |
|---|---|---|---|---|
| **R01 / D01** | Incomplete catalogue metadata (authors, editions, ISBNs missing from `Data/` price lists) | **Critical (20)** | `books.seed.json` uses nullable `edition`/`isbn` and `'Editorial Board'` default author so UI/API work immediately with the 41 `Data/` books. | Hajra / Nashra |
| **R02 / D05** | Frontend/Backend schema mismatch at integration | **High (16)** | Single `packages/shared` Zod schema + `openapi.yaml` shared by both teams in one monorepo. | Nashra / Sauban |
| **R04 / D04** | `wa.me` URL length truncation on large carts or mobile browser differences | **High (12)** | 1,800-char URL length guard with "Copy Order Text" fallback + mandatory *"Press send in WhatsApp..."* notice. | Ahmad / Ihtisham |
| **R05 / D10** | Late defect discovery before 28 Dec Eval / 01 Jan launch | **High (16)** | Automated Vitest + Supertest + Playwright CI on every PR; continuous integration checks. | Ihtisham |
| **R06 / D09** | Price mismatch between cart UI and client price list | **High (12)** | Integer PKR prices in SQLite; `POST /api/cart/summary` & `/orders/whatsapp` always recompute totals server-side. | Sauban / Hajra |
| **R07 / D06** | Deployment skill gap (`1/4`) & unconfirmed hosting | **High (12)** | Single-process Express + bundled read-only SQLite (zero external DB setup); one-command build & Render/Node deployment guide. | Ihtisham / Hajra |
| **R03 / D03** | Scope creep from unapproved Chatbot (`US-20`) or Payment Gateway (`R09`) | **Moderate (9)** | Excluded from V1 codebase and `openapi.yaml`; isolated in `15_CONDITIONAL` / V2 roadmap. | Umar / Hajra |

---

## 2. Requirements Discrepancies Requiring Resolution

1. **`Docs/api_contract.json` `inStock` field vs. `BR-8`:** `api_contract.json` exposes `inStock: true`, whereas `BR-8` forbids showing stock status. **Architecture Decision:** Removed `inStock` from `openapi.yaml` and DB schema.
2. **Prototype "Order by email" vs. `FR-12` / `US-18`:** Prototype includes an email button, but SRS/User Stories mark it `Optional (PENDING CONFIRMATION)`. **Architecture Decision:** Excluded from V1 core until confirmed.
3. **Contact Phone/Email Mismatch:** Prototype JS uses `0332-4142051` (`waLink`) and `0300-4286327` (`callLink`); `api_contract.json` uses `info@theproviders.pk` and `923001234567`. Contract §15 lists `theproviderbooks@gmail.com`, `0332-4142051`, `0300-4286327`. **Action:** Hajra to confirm exact production WhatsApp & call numbers with Kamran Baig.
4. **Milestone & Signature Date Discrepancies:** Contract milestones (20 Dec Sunday, 25 Dec Holiday) differ from Release Plan (01 Jan Launch); Contract signatures read `12-10-2026`.

---

## 3. Client & Product Owner Decisions Required

| Decision | Impact | Owner |
|---|---|---|
| Confirm full book list, authors, editions, and remaining publishers (`D01`, SRS §9 #1–3) | Final `books.seed.json` content | Hajra → Client |
| Confirm Admin Panel (`US-19`), Email Ordering (`US-18`), Chatbot (`US-20`), JazzCash (`R09`), Urdu (`SRS §9 #7`) | V1 vs. V2 scope | Hajra → Client & PO |
| Confirm domain name, hosting account, and payment (`D06`, Contract §4) | Production URL & DNS/TLS setup | Hajra → Client → Ihtisham |
| Confirm exact WhatsApp number vs. voice number (`0332-4142051` vs `0300-4286327`) | `STORE_WHATSAPP` / `STORE_PHONE` env vars | Hajra → Client |
