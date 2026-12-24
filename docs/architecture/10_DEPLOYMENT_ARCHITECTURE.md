# 10 – Deployment Architecture

> **Owner:** Muhammad Ihtisham (Deployment — Skill Gap `R07`, Dependency `D06`) + Hajra Masood (Client hosting payment per Contract §4)  
> **Target:** Production HTTPS live by Sprint 4 (01 Jan 2027)  

---

## 1. Hosting Evaluation & Recommendation

Given Contract §4 (*client pays for domain & hosting directly*), PKR 15,000 fee, and `R07` (Deployment skill rating `1/4`), recurring costs must be **PKR 0 or minimal**:

| Option | Monthly Cost | HTTPS | Node.js + SQLite Fit | Recommendation |
|---|---|---|---|---|
| **Render (Free/Starter Web Service)** | $0 (Free tier sleeps after 15m) or $7/mo | Automatic TLS | Excellent (single Node service; bundled read-only SQLite survives restarts) | **Recommended for Academic Demo / Staging & Low-Cost Launch** |
| **Railway / Fly.io** | $0–$5/mo | Automatic TLS | Excellent | Good alternative |
| **Local cPanel / Shared Hosting with Node.js Selector** | PKR ~5,000–8,000/yr (client-owned) | Let's Encrypt | Good if Node 20+ & `better-sqlite3` native build supported | **Viable if client prefers PK hosting** |

> **Critical Note on Read-Only SQLite:** Because V1 has no admin writes or customer/order writes, `theproviders.db` is built during CI/build (`npm run db:seed`) and deployed inside the container/bundle. It **never** loses data on container restarts and requires **no** paid persistent disk or external database server.

---

## 2. Deployment Topology

```mermaid
flowchart LR
    User["Customer Browser (Mobile / Desktop)"]
    DNS["DNS + HTTPS / TLS Termination"]
    Node["Node.js 24 Express Process (Port 3000)"]
    SPA["Static React Bundle (apps/web/dist) + Covers"]
    DB[("theproviders.db (Read-Only SQLite)")]

    User -->|"HTTPS (443)"| DNS --> Node
    Node -->|"GET / & /images/*"| SPA
    Node -->|"GET/POST /api/*"| DB
```

---

## 3. Environments & Environment Variables

- **Development:** `apps/web` on Vite (`http://localhost:5173`, proxying `/api` to `http://localhost:3000`) + `apps/api` (`tsx watch`).
- **Staging / Demo (for 28 Dec Evaluation):** Free Render Web Service deployed from `main` branch.
- **Production (01 Jan 2027):** Client-owned custom domain (e.g., `theproviders.pk` or `theprovidersbooks.pk`) pointed via CNAME/A record with HTTPS enforced.

### Required Environment Variables (`.env.example`, no secrets in Git)
```dotenv
NODE_ENV=production
PORT=3000
DATABASE_PATH=./data/theproviders.db
STORE_NAME=The Providers
STORE_WHATSAPP=923324142051
STORE_PHONE=0300-4286327
STORE_EMAIL=theproviderbooks@gmail.com
STORE_CITY=Lahore
```

---

## 4. Build, CI/CD, Rollback & Handover

- **Build Sequence:** `npm ci && npm run build -w packages/shared && npm run build -w apps/web && npm run build -w apps/api && npm run db:seed`
- **CI (GitHub Actions):** Runs `typecheck`, `lint`, `test`, and `build` on every Pull Request to `main`.
- **Monitoring & Backups:** Platform HTTP health check (`GET /api/health` → `200 { status: "ok" }`); catalogue backup is `apps/api/data/books.seed.json` in Git.
- **Rollback:** One-click redeploy of previous Git tag (`v1.0.x`) on Render/hosting dashboard.
- **Client Handover:** Transfer GitHub repo access, hosting login, domain registrar credentials, and a 1-page "How to Update Book Prices" guide (`books.seed.json` + redeploy).
