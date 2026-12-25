# 08 – Security & Privacy Architecture

> **Compliance Basis:** SRS §4 (Security & Privacy), Contract §9, DoD D05 & D06  

---

## 1. Data Classification

| Data | Classification | Storage / Lifetime | Rule |
|---|---|---|---|
| Book catalogue (title, author, publisher, class, price, cover) | **Public** | Persisted in SQLite `books` | Read-only in V1 |
| Store contact info (WhatsApp, phone, email, city) | **Public** | Env config (`GET /api/config/contact`) | Kept in one place |
| Cart items (`bookId`, `quantity`) | **Transient / Client** | Browser `localStorage` (`providers-cart`) | Zero PII |
| Customer `name`, `phone`, `address` | **Sensitive / Transient** | React component state + in-flight HTTPS `POST` only | **Never** written to DB, `localStorage`, or server logs |
| Bank / mobile wallet numbers, card details | **Excluded** | **Not collected** | Shared only on WhatsApp (`BR-2`, `BR-3`) |

---

## 2. Security Controls

- **HTTPS Everywhere:** Production traffic served exclusively over TLS/HTTPS; HSTS enabled via `helmet`.
- **Input Validation & Injection Prevention:**
  - All query/path/body inputs validated by Zod schemas (`apps/api/src/middleware/validate.ts`).
  - All SQLite queries use `better-sqlite3` prepared statements (`?` placeholders) — zero string-interpolated SQL.
  - React JSX auto-escapes rendered text, preventing stored/reflected XSS.
- **HTTP Security Headers (`helmet`):**
  - `Content-Security-Policy`: `default-src 'self'`, `style-src 'self' https://fonts.googleapis.com`, `font-src 'self' https://fonts.gstatic.com`, `img-src 'self' data:`.
  - `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer` (prevents leaking URL parameters).
- **Rate Limiting:** `express-rate-limit` (e.g., 120 req/min per IP on `/api/*`) protects `/api/orders/whatsapp` and `/api/books` from abuse.
- **CORS:** Disabled in production (same-origin Express serving both `dist/` and `/api`); restricted to `http://localhost:5173` in development.
- **Error Handling & Logging:** No stack traces in production JSON responses; `POST /api/orders/whatsapp` bodies are explicitly excluded from HTTP access logs.
- **Dependency Hygiene:** `npm audit` run in CI; no unused third-party packages.

---

## 3. Threat Model

| Asset | Threat | Impact | Mitigation | Owner | Residual Risk |
|---|---|---|---|---|---|
| Customer PII (`name`, `phone`, `address`) | Persisted in logs or browser storage | Privacy breach (violates SRS §4 & Contract §9.2) | No DB table; no `localStorage`; request body redaction in logger | Team B (Nashra) + Team A (Ahmad) | Low |
| Catalogue Prices | Client modifies price in browser before ordering | Wrong order total sent on WhatsApp (`R06`) | `POST /api/cart/summary` & `/api/orders/whatsapp` recompute totals from SQLite | Team B (Sauban) | Low (Client also verifies on WA per BR-5) |
| SQLite Catalogue | SQL Injection via `?q=` or `:id` | DB error or unauthorized read | Parameterized queries (`?`) + Zod validation | Team B (Sauban) | Very Low |
| Public API | Flooding / scraping | Service degradation | `express-rate-limit` + small read-only DB | Team B (Nashra) | Low |
| WhatsApp Deep-Link | Phishing / tampered destination number | Orders redirected | `STORE_WHATSAPP` configured server-side in env | Team B (Ihtisham) | Very Low |
