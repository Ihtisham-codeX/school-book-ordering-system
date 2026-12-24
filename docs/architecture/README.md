# Technical Architecture Documentation – The Providers

> **Project:** The Providers – Book Ordering Website (Lahore, Pakistan)  
> **Status:** Architecture Baseline for Review (No code/PMI files modified)  
> **Date:** 24 December 2026  

---

## Executive Summary

- **Recommended Stack:** **React 18 + Vite + TypeScript** (Frontend) + **Node.js 24 + Express 4 + TypeScript** (Backend REST API) + **SQLite 3 (`better-sqlite3`)** (Catalogue DB) in a single npm-workspaces **Layered Modular Monolith**.
- **Why This Fits:** Implements Team B's existing `Docs/api_contract.json` 1:1, enables parallel Team A / Team B development via shared Zod/TypeScript contracts, enforces server-side integer PKR price calculation (`R06`), requires **zero** recurring database hosting cost, and deploys as a single HTTPS Node.js process (mitigating deployment skill gap `R07`).
- **Privacy & Scope:** Strictly enforces V1 rules — **No COD**, **No online payment gateway**, **No customer login**, **No stock status (`BR-8`)**, and **zero persistent storage of customer PII**.

---

## Architecture Documents Index

| Document | Purpose |
|---|---|
| [00_PROJECT_ANALYSIS.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/00_PROJECT_ANALYSIS.md) | Workspace inventory, prototype assessment, requirements & discrepancies |
| [01_TECH_STACK.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/01_TECH_STACK.md) | Weighted decision matrix & full stack specification |
| [02_SYSTEM_ARCHITECTURE.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/02_SYSTEM_ARCHITECTURE.md) | Context, Container, Component diagrams & failure boundaries |
| [03_FRONTEND_ARCHITECTURE.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/03_FRONTEND_ARCHITECTURE.md) | React SPA routing, components, state boundaries & accessibility |
| [04_BACKEND_ARCHITECTURE.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/04_BACKEND_ARCHITECTURE.md) | Express modular monolith, search/filter/sort & PII redaction |
| [05_DATA_ARCHITECTURE.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/05_DATA_ARCHITECTURE.md) | SQLite schema, ER diagram, integer PKR & `Data/` seeding |
| [06_API_AND_INTEGRATION_CONTRACTS.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/06_API_AND_INTEGRATION_CONTRACTS.md) | REST API contracts, JSON examples & [openapi.yaml](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/openapi.yaml) |
| [07_CART_AND_WHATSAPP_FLOW.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/07_CART_AND_WHATSAPP_FLOW.md) | Cart lifecycle, integer math, `wa.me` deep-link & sequence diagrams |
| [08_SECURITY_AND_PRIVACY.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/08_SECURITY_AND_PRIVACY.md) | Data classification, CSP/helmet, rate limiting & threat model |
| [09_TESTING_STRATEGY.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/09_TESTING_STRATEGY.md) | Vitest, Supertest, Playwright E2E & `Test and Demo Record.xlsx` alignment |
| [10_DEPLOYMENT_ARCHITECTURE.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/10_DEPLOYMENT_ARCHITECTURE.md) | Low-cost HTTPS hosting, CI/CD, read-only SQLite & client handover |
| [11_REPOSITORY_STRUCTURE.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/11_REPOSITORY_STRUCTURE.md) | Monorepo layout & 8-member Git workflow |
| [12_TEAM_IMPLEMENTATION_PLAN.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/12_TEAM_IMPLEMENTATION_PLAN.md) | Team A & B ownership, interface matrix & phased roadmap |
| [13_REQUIREMENTS_TRACEABILITY.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/13_REQUIREMENTS_TRACEABILITY.md) | End-to-end SRS → US → Component → API → Test traceability |
| [14_ARCHITECTURE_RISKS_AND_DECISIONS.md](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/14_ARCHITECTURE_RISKS_AND_DECISIONS.md) | Technical risks, SRS/API discrepancies & open client decisions |
| `ADR/` | [ADR-001](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/ADR/ADR-001-architecture-pattern.md) – [ADR-009](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/ADR/ADR-009-privacy-and-customer-data.md) Architecture Decision Records |

---

## Recommended Next Step After Review

1. **Review & Approve Architecture** with Product Owner (Dr. Khaldoon) and both teams (resolve `inStock` removal from `api_contract.json` and confirm V1 scope exclusions).
2. **Initialize Git & Monorepo Foundation** (`git init`, `packages/shared`, `apps/api`, `apps/web`) and seed the 41 existing `Data/` books into `books.seed.json`.
