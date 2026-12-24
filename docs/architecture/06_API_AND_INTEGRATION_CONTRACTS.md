# 06 – API & Integration Contracts

> **Owners:** Team B – Nashra Shakeel & Sauban Ahmad (Providers) ↔ Team A – Mah Gul Khan & Ahmad (Consumers)  
> **Dependencies:** `D05` (API Contract), `D07` (Catalogue & Search), `D08` (Filter/Sort/Detail), `D09` (Cart Structure)  
> **Machine-Readable Spec:** [openapi.yaml](file:///d:/University/5th_Sem/SE-341-SPM/TheProviders/docs/architecture/openapi.yaml)  

---

## 1. Contract Alignment & Corrections to `Docs/api_contract.json`

This specification refines `Docs/api_contract.json` to resolve detected SRS conflicts:
1. **Removed `inStock`:** `Docs/api_contract.json` included `"inStock": true`, which violates **BR-8**. Removed from all responses.
2. **Added `author` & `description`:** `FR-1` requires `author` on catalogue cards; `Book` objects now include `author` (required) and `description` (optional).
3. **Added `title_desc`:** `FR-4` / `US-04` / `TC-04-04` require `Title Z–A` (`title_desc`), which was missing from `Docs/api_contract.json`.
4. **Standardized Contact Defaults:** Aligned with `Website Development Contract.docx` §15 (`theproviderbooks@gmail.com`, `923324142051`, `0300-4286327`).

---

## 2. Endpoint Summary

| Method | Endpoint | Purpose | User Stories | Owner |
|---|---|---|---|---|
| `GET` | `/api/books` | List, search (`q`), filter (`publisher`, `class`, `category`), sort (`sort`) | US-01, US-02, US-03, US-04 | Sauban / Nashra |
| `GET` | `/api/books/filters` | Distinct `publishers`, `classes`, `categories` for dropdowns | US-03 | Nashra / Sauban |
| `GET` | `/api/books/:id` | Single book details (`404` if missing) | US-05 | Sauban |
| `POST` | `/api/cart/summary` | Validate items against DB prices; compute integer PKR line & grand totals | US-06, US-07, US-08 | Sauban |
| `POST` | `/api/orders/whatsapp` | Validate cart + customer details; return formatted `wa.me` URL | US-09, US-10, US-11 | Sauban |
| `GET` | `/api/config/contact` | Public store WhatsApp, phone, email, city | US-13, US-14 | Sauban |

---

## 3. Shared Schemas & Examples

### `GET /api/books?publisher=Aquiline+Publications&sort=price_asc`
**Response `200 OK`:**
```json
{
  "count": 2,
  "books": [
    {
      "id": "aq-hc-01",
      "title": "Hello Computer! Book 1",
      "author": "Aquiline Editorial Board",
      "publisher": "Aquiline Publications",
      "edition": "SNC Edition",
      "class": "1",
      "category": "Computer",
      "price": 400,
      "coverUrl": "/images/books/aq-hc-01.jpg"
    },
    {
      "id": "aq-hc-02",
      "title": "Hello Computer! Book 2",
      "author": "Aquiline Editorial Board",
      "publisher": "Aquiline Publications",
      "edition": "SNC Edition",
      "class": "2",
      "category": "Computer",
      "price": 410,
      "coverUrl": "/images/books/aq-hc-02.jpg"
    }
  ]
}
```

### `POST /api/cart/summary`
**Request:**
```json
{
  "items": [{ "bookId": "aq-hc-01", "quantity": 2 }]
}
```
**Response `200 OK`:**
```json
{
  "items": [
    {
      "bookId": "aq-hc-01",
      "title": "Hello Computer! Book 1",
      "unitPrice": 400,
      "quantity": 2,
      "lineTotal": 800
    }
  ],
  "grandTotal": 800
}
```

### `POST /api/orders/whatsapp`
**Request:**
```json
{
  "customer": {
    "name": "Ali Khan",
    "phone": "03001234567",
    "address": "House 12, Block B, Johar Town, Lahore"
  },
  "items": [{ "bookId": "aq-hc-01", "quantity": 2 }]
}
```
**Response `200 OK`:**
```json
{
  "grandTotal": 800,
  "whatsappNumber": "923324142051",
  "message": "New Book Order - The Providers\n\n1. 2 x Hello Computer! Book 1 (Rs 400) = Rs 800\n\nGrand Total: Rs 800\n\nCustomer Details:\nName: Ali Khan\nPhone: 03001234567\nAddress: House 12, Block B, Johar Town, Lahore\n\nNote: Advance payment (No COD). Please confirm availability and payment details.",
  "whatsappUrl": "https://wa.me/923324142051?text=..."
}
```

### Standard Error Response (`400` / `404` / `500`)
```json
{
  "error": "Cart is empty or customer details are missing",
  "code": "VALIDATION_ERROR",
  "details": [
    { "field": "customer.phone", "message": "Phone number is required" }
  ]
}
```

---

## 4. Cross-Team Handover Checklist (`D05`, `D07`, `D08`, `D09`)

- [ ] Both Team A (Mah Gul, Ahmad) and Team B (Nashra, Sauban) sign off on `openapi.yaml` and `packages/shared` types.
- [ ] `GET /api/books` and `GET /api/books/filters` return valid JSON with seeded data (`D07`, `D08`).
- [ ] `POST /api/cart/summary` and `POST /api/orders/whatsapp` verified by Ihtisham via Supertest (`D09`, `D10`).
