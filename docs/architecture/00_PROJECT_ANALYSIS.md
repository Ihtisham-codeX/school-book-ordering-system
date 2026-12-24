# 00 – Project Analysis & Existing System Assessment

> **Document Status:** Baseline Architecture Analysis (Confirmed Facts vs. Open Decisions)  
> **Project:** The Providers – Book Ordering Website (Lahore, Pakistan)  
> **Date:** 24 December 2026  

---

## 1. Workspace Inventory & Sources Inspected

A recursive inspection of `d:\University\5th_Sem\SE-341-SPM\TheProviders` was performed without modifying any existing files.

### 1.1 Source Code & Technical Artifacts
| Path | Type | Status | Notes |
|---|---|---|---|
| `The Providers – A Book Delivery.html` | Single-file HTML/CSS/JS prototype (178,530 bytes, 203 lines) | Existing Sprint 1 Prototype | Contains embedded base64 PNG logos, inline CSS, 12 sample books, category chips, search, sort, cart drawer, WhatsApp/email links. |
| `Docs/api_contract.json` | JSON REST API draft (151 lines) | Draft Contract | Defines 6 endpoints under `/api` (`GET /books`, `GET /books/:id`, `GET /books/filters`, `POST /cart/summary`, `POST /orders/whatsapp`, `GET /config/contact`). |
| `.git/` | Git repository | **Missing** | No version control initialized in workspace (`Test-Path .git` = `False`). |
| `package.json` / lockfiles | Node/Build manifests | **Missing** | No build system, test runner, or backend code exists yet in workspace. |

### 1.2 Client Catalogue Data (`Data/`)
| Path | Contents | Status |
|---|---|---|
| `Data/Aquiline pre school series/` | 13 `.jpg` book covers (`I Can Read English` Steps 1–3, `I Can Write English` Steps 1–2, `Maths` Steps 1–3, `میری پہچان اردو` 1–3 & عملی قاعدہ 1–2) | Received |
| `Data/Aquiline Publications/` | 12 `.jpg` book covers (`Hello Computer!` 1–5, `حی علی الفلاح` اول–ششم) | Received |
| `Data/Gleam publications/` | 16 `.jpg` book covers (`Learning Computer` Grades 1–8, `Fun ART` A, B, C, 1–5) | Received |
| `Data/WhatsApp Image 2026-12-19 at 4.40.17 PM.jpeg` | Aquiline Price List 2025–2026 (effective 1 Dec 2025; PKR 400–680) | Received (19 Dec 2026) |
| `Data/Gleam and Kingstone Publisher's Broucher 2026-27.pdf` | 2-page PDF price brochure (PKR 380–740) | Received |

### 1.3 Authoritative Project Management & Requirements Documents (`Docs/`)
- **Requirements & Scope:** `Docs/00 Additional Docs/SRS_The_Providers.docx` (v1, 12 Dec 2026), `Docs/00 Additional Docs/User Stories The Providers.xlsx` (US-01–US-20), `Docs/00 Additional Docs/Project Charter The Providers.docx`, `Docs/00 Additional Docs/Stakeholder Vision Document.docx`, `Docs/01 Project Goal Document.docx`.
- **Commercial:** `Docs/28 Client Evidence Log/Website Development Contract.docx` (PKR 15,000; signed; 30% advance PKR 4,500 verified in `Advance payment PKR 4,500 - 12-12-2026 (masked).png`), `Docs/28 Client Evidence Log/Client Evidence Log.xlsx`.
- **Team & Governance:** `Docs/04 Talent and Skills Spreadsheet.xlsx`, `Docs/05 RACI Matrix.xlsx`, `Docs/06 Team Coordination Agreement.docx`, `Docs/03 Definition of Done.docx`.
- **Planning, SoS & Tracking:** `Docs/08 Release Plan and Traceability.docx`, `Docs/30 Sprint 2 Release Plan.docx`, `Docs/10 Sprint Schedule/Master Sprint Schedule (Sprints 1-4).docx`, `Docs/11 Capacity and Resource Board/Resource_Board_Sprint_2.xlsx`, `Docs/15 Dependency Log.xlsx` (D01–D10), `Docs/17 Risk Report.docx` (R01–R11), `Docs/18 Risk Worksheet/The_Providers_Risk_Register_PMI.xlsx`, `Docs/14 Meeting Logs/SoS Meeting Logs.docx`, `Docs/16 SoS Board/SoS Board.xlsx`, `Docs/19 Integrated Status Tracker.xlsx`, `Docs/23 Test and Demo Record.xlsx`, `Docs/26 Sprint 1 Report.docx`, `Docs/27 Sprint 1 Backlog.xlsx`, `Docs/29 Evidence Pack Index.xlsx`, `Docs/21 Velocity Chart/Sprint Velocity Chart.xlsx`, `Docs/22 Weekly Status Report/Consolidated Weekly Status Report.docx`.

---

## 2. Project Purpose, Users & Business Problem

- **Business Problem:** The Providers (Lahore, Pakistan) currently collects and processes school book orders manually via unstructured WhatsApp/phone messages. Customers struggle to discover titles across multiple publishers, and staff spend excessive time clarifying titles, editions, prices, and delivery addresses.
- **Product Vision (V1):** A lightweight, mobile-first, public web catalogue and WhatsApp order-preparation platform—**not** a full e-commerce marketplace.
- **User Types (SRS §2.2):**
  1. **Customer (Parents, Students, Teachers, Individuals):** Browse, search, filter, sort, view book details, manage a cart, enter name/phone/address, and initiate a structured WhatsApp order without creating an account.
  2. **Client / Staff (The Providers):** Receive structured WhatsApp orders, manually verify stock and final charges, share bank/mobile-wallet payment details on WhatsApp, verify payment proof, and dispatch orders (US-15–US-17).
  3. **Administrator (Conditional — US-19):** Manage books and prices only if explicitly approved in V1 scope (currently `PENDING CONFIRMATION`).

---

## 3. Existing Implementation Assessment (`The Providers – A Book Delivery.html`)

The existing HTML file is a **Sprint 1 static prototype**, **not** a production application.

### 3.1 Reusable Elements
- **Visual Brand Identity:** Cream background (`#f7efe4`), warm surface (`#fffaf3`), navy ink/brand (`#141c2e`), bronze accent (`#b8895a`), border (`#e3d3bf`), `Cormorant Garamond` + `Figtree` Google Fonts, and embedded base64 brand logo marks.
- **Core UI Concepts:** Sticky header with cart count badge, hero search bar, category filter chips, sort dropdown, responsive CSS grid, slide-over cart drawer, and WhatsApp `wa.me` URL encoding logic.

### 3.2 Critical Gaps vs. Approved SRS & DoD
| Area | Prototype State | Required State (SRS / User Stories / DoD) | Gap Severity |
|---|---|---|---|
| **Catalogue Data** | 12 hardcoded mock books (`id, t, a, c, p, h`) | Real client books with `id`, `title`, `author`, `publisher`, `class`, `category`, `edition`, `price` (PKR), `coverUrl` | **Critical** |
| **Filters (FR-3 / US-03)** | Category chips only | Individual **and combined** filters for **Publisher**, **Class/Grade**, and **Category** | **High** |
| **Sorting (FR-4 / US-04)** | Price low→high, high→low, Title A→Z | Must also include **Title Z→A** | **Medium** |
| **Book Details (FR-5 / US-05)** | None (cards only) | Dedicated book detail view/modal/route showing cover, publisher, edition, class/grade, PKR price | **High** |
| **WhatsApp Notices (FR-11, FR-13 / US-12)** | Opens `wa.me` directly with no notice | Must display *"Press send in WhatsApp to complete your order"*, advance-payment-on-WhatsApp note, and **NO COD** notice | **High** |
| **Email Order Button (FR-12 / US-18)** | Present (`Order by email`) | SRS FR-12 & US-18 mark Email ordering as **Optional / Pending Confirmation** | **Scope Check** |
| **Floating WhatsApp Button (FR-15 / US-14)** | Missing | Floating WhatsApp quick-enquiry button on every view | **Medium** |
| **Contact Info (FR-14 / US-13)** | Footer/section only; phone/WA mismatch (`0332-4142051` in JS vs `0300-4286327` in call link) | Consistent WhatsApp, phone, email, and city (Lahore) on every page | **Medium** |
| **Backend / API Integration** | None (in-memory JS array) | Team B REST API per `Docs/api_contract.json` & D05/D07/D08/D09 | **High** |
| **Testing & DoD** | 0 automated tests; `Test and Demo Record.xlsx` shows 0/35 tests run | Automated unit, API, integration, E2E tests + cross-browser mobile verification | **Critical** |

---

## 4. Requirements Classification & Scope Exclusions

### 4.1 V1 Mandatory (MVP)
- **US-01 (FR-1):** Browse book catalogue grid (cover, title, author, PKR price).
- **US-02 (FR-2):** Search books by title (case-insensitive, partial match, empty-state handling).
- **US-03 (FR-3):** Filter by publisher, class/grade, and category (individually and combined).
- **US-04 (FR-4):** Sort by price (asc/desc) and title (A–Z / Z–A).
- **US-05 (FR-5):** View book details (cover, publisher, edition, class/grade, PKR price).
- **US-06 (FR-6):** One-click Add to Cart.
- **US-07 (FR-7):** Increment, decrement, remove items (zero quantity removes cleanly).
- **US-08 (FR-8):** Accurate line totals and grand total in PKR.
- **US-09 (FR-9, BR-7):** Collect customer name, phone number, delivery address.
- **US-10 (FR-10):** Block order if cart is empty or any required field is missing.
- **US-11 (FR-11):** Prefilled WhatsApp click-to-chat (`wa.me`) order message.
- **US-12 (FR-11, FR-13):** "Press send in WhatsApp..." notice, advance payment note, NO COD.
- **US-13 (FR-14):** Client WhatsApp, phone, email, Lahore city on every page.
- **US-14 (FR-15):** Floating WhatsApp quick-enquiry button.
- **NFRs:** < 3 min order flow, mobile-first, Chrome/Safari/Edge/Firefox, HTTPS, **zero persistent storage of customer PII**.

### 4.2 Manual Client Operations (Off-Website)
- **US-15, US-16, US-17 (BR-2–BR-6, BR-8):** Stock check, final price/delivery confirmation, advance payment proof review, and dispatch happen manually on WhatsApp.

### 4.3 Conditional / Pending Confirmation
- **US-18 (FR-12):** "Order by email" (Optional).
- **US-19 (UC-7):** Admin Panel to manage catalogue (Pending SRS §9 #4).
- **US-20 (D03 / R03):** Chatbot / Agent Assistant (Blocked pending written client approval).

### 4.4 Explicitly Excluded from V1
- Cash on Delivery (COD) — **BR-1**
- In-website online payment gateway (JazzCash/Easypaisa/cards) — **BR-3, Charter** (pending formal confirmation per R09)
- Customer accounts, login, and order tracking — **SRS §1.3, Charter**
- Displaying in-stock / out-of-stock status — **BR-8**

---

## 5. Detected Discrepancies & Open Decisions

1. **CRITICAL — `inStock` Field in `Docs/api_contract.json` vs. SRS BR-8:** `api_contract.json` includes `"inStock": true` in `/books` and `/books/:id`, which violates **BR-8** (*"The website does not show in-stock or out-of-stock status"*). **Action:** Remove `inStock` from public API responses.
2. **Email Ordering (`FR-12` / `US-18`):** Included in the Sprint 1 HTML prototype (`Order by email`), but marked `Optional (PENDING CONFIRMATION)` in SRS §2.4 & User Stories.
3. **Contact Details Consistency:** Contract §15 lists `theproviderbooks@gmail.com`, `0332-4142051`, `0300-4286327`. `api_contract.json` uses placeholder `info@theproviders.pk` and `923001234567`. Must standardize on verified client values.
4. **Catalogue Completeness (D01 / SRS §9 #1–3):** 41 cover images and 2 publisher price lists (Aquiline & Gleam/Kingstone) are in `Data/`, but authors, editions, ISBNs, and full publisher list are incomplete.
5. **Schedule Conflicts:** Contract Milestone 3 (20 Dec, Sunday) and Milestone 5 (25 Dec, Public Holiday) conflict with Release Plan (Sprint 3 ends 24 Dec, Sprint 4 launch 01 Jan 2027).
6. **Contract Signature Date Typo:** `Website Development Contract.docx` is dated `10/12/2026` at top, but signatures read `12-10-2026` (MM-DD vs DD-MM).
7. **Deployment Skill Gap (R07 / D06):** `Talent and Skills Spreadsheet` rates Deployment proficiency as `1` (No Current Competency), and domain/hosting ownership is unconfirmed.
8. **Scope Confirmation:** Written client decisions still needed for Admin Panel (US-19), Chatbot (US-20/D03), JazzCash/Easypaisa (D-00-3/R09), and Urdu language support (SRS §9 #7).
