# Catalogue Data Gaps & Discrepancies Report

> **Sources Inspected:** `Data/WhatsApp Image 2026-12-19 at 4.40.17 PM.jpeg`, `Data/Gleam and Kingstone Publisher's Broucher 2026-27.pdf`, and all 41 `.jpg` files in `Data/`.  

---

## 1. Summary of Data Completeness

- **Total Verified Priced Books in `books.seed.json`:** **74 books**
  - `Aquiline Publications`: 33 priced books (8 `Hello Computer!`, 8 `حی علی الفلاح`, 5 `I Can Read/Write English`, 3 `Aquiline Maths`, 5 `میری پہچان اردو` Pre-School, 4 `میری پہچان اردو` Primary Series)
  - `Gleam Publications`: 16 priced books (8 `Fun ART`, 8 `Learning Computer`)
  - `Kingstone Publisher's`: 25 priced books (5 `نور اسلامیات`, 5 `میری اردو`, 7 `میزانِ سخن`, 8 `Enjoy Phonics / English Grammar`)
- **Pending Price Confirmation:** **1 book** (`میری پہچان اردو 5` Primary School Series — price is blank on Aquiline Price List).

---

## 2. Specific Gaps, Ambiguities & Duplicates

| Issue | Details | Impact / Action Required |
|---|---|---|
| **Missing Authors & ISBNs (`SRS §9 #1`)** | Neither the Aquiline price list nor the Gleam & Kingstone brochure lists authors or ISBNs. | `author` defaults to `'Editorial Board'`; `isbn` is `NULL`. Hajra to confirm with client if authors are required. |
| **Missing Individual Cover Images (34 books)** | Only 40 unique cover `.jpg`s exist in `Data/` (`Hello Computer! 6–8`, `حی علی الفلاح 7–8`, `Aquiline Primary Urdu 1–5`, and all 25 `Kingstone` books lack standalone `.jpg`s). | `cover_url` is `NULL` for these 34 books; UI uses placeholder (`TC-01-04`). Hajra to request missing covers (`D01`). |
| **Duplicate Cover Image** | `Data/Aquiline Publications/حی علی الفلاح/` contains both `حی علی الفلاح (اول).jpg` and `حی علی الفلاح (اول) (2).jpg`. | Mapped only `حی علی الفلاح (اول).jpg` to `aq-haf-01`; duplicate ignored. |
| **Blank Price (`aq-pri-urdu-5`)** | `میری پہچان اردو 5` (Primary School Series) has no price printed on the Aquiline 2025–26 list. | Excluded from `books` array (`pendingPriceConfirmation`) until client confirms PKR price. |
| **Missing Editions (`Kingstone` 1–5)** | `نور اسلامیات`, `میری اردو`, `میزانِ سخن`, and `Enjoy Phonics 1–5` do not state edition on the brochure. | `edition` set to `NULL` (handled by `TC-05-05`). |
| **Remaining Publishers (`SRS §9 #3`)** | Prototype & `api_contract.json` mention Oxford/Cambridge/PTB, which are not yet in `Data/`. | Hajra to confirm if additional publisher lists are coming. |
