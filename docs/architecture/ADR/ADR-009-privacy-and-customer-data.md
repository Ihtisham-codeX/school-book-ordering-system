# ADR-009: Privacy & Customer Data Handling (Zero Persistent PII Storage)

- **Status:** Approved by Constraint (SRS §4, Contract §9.2, DoD D05)
- **Context:** Customers enter name, phone number, and delivery address (`US-09`) to generate a WhatsApp order.
- **Options Considered:** (1) Save customer/order records in SQLite; (2) Strictly transient PII (React state → `POST /api/orders/whatsapp` → `wa.me` URL → discarded).
- **Decision:** **Zero persistent storage of customer PII** in database, server logs, or browser `localStorage`/`sessionStorage`.
- **Rationale:** Directly mandated by SRS §4 (*"Name, phone and address are not saved on the website"*) and Contract §9.2.
- **Trade-offs & Consequences:** Customers re-enter details on repeat orders; website has no order history (consistent with V1 exclusions).
- **Reconsider If:** V2 formally introduces Customer Accounts and Order Tracking with explicit privacy policy updates.
