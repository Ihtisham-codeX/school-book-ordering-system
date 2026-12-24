-- The Providers – Executable Sample & API Support Queries (SQLite 3)

-- 1. Retrieve all books (default featured order)
SELECT id, title, author, publisher, edition, class_grade AS class, category, price_pkr AS price, cover_url AS coverUrl, description
FROM books
ORDER BY id ASC;

-- 2. Search by title (case-insensitive partial match, US-02 / FR-2)
SELECT id, title, author, publisher, class_grade AS class, category, price_pkr AS price, cover_url AS coverUrl
FROM books
WHERE LOWER(title) LIKE LOWER('%Computer%')
ORDER BY id ASC;

-- 3. Filter by publisher (US-03 / FR-3)
SELECT id, title, author, publisher, class_grade AS class, category, price_pkr AS price
FROM books
WHERE publisher = 'Gleam Publications'
ORDER BY id ASC;

-- 4. Filter by class/grade (US-03 / FR-3)
SELECT id, title, author, publisher, class_grade AS class, category, price_pkr AS price
FROM books
WHERE class_grade = '1'
ORDER BY id ASC;

-- 5. Filter by category (US-03 / FR-3)
SELECT id, title, author, publisher, class_grade AS class, category, price_pkr AS price
FROM books
WHERE category = 'Mathematics'
ORDER BY id ASC;

-- 6. Combined search + multi-filter (US-02 + US-03)
SELECT id, title, author, publisher, class_grade AS class, category, price_pkr AS price
FROM books
WHERE publisher = 'Aquiline Publications'
  AND class_grade = '1'
  AND category = 'Computer'
  AND LOWER(title) LIKE LOWER('%Hello%')
ORDER BY id ASC;

-- 7a. Sort price ascending (US-04 / FR-4, stable tie-breaker id ASC)
SELECT id, title, price_pkr AS price
FROM books
ORDER BY price_pkr ASC, id ASC;

-- 7b. Sort price descending (US-04 / FR-4, stable tie-breaker id ASC)
SELECT id, title, price_pkr AS price
FROM books
ORDER BY price_pkr DESC, id ASC;

-- 8a. Sort title A-Z (US-04 / FR-4)
SELECT id, title, price_pkr AS price
FROM books
ORDER BY LOWER(title) ASC, id ASC;

-- 8b. Sort title Z-A (US-04 / FR-4)
SELECT id, title, price_pkr AS price
FROM books
ORDER BY LOWER(title) DESC, id ASC;

-- 9. Retrieve single book by ID (US-05 / FR-5)
SELECT id, title, author, publisher, edition, class_grade AS class, category, price_pkr AS price, cover_url AS coverUrl, description
FROM books
WHERE id = 'aq-hc-01';

-- 10. Retrieve distinct filter values (GET /api/books/filters)
SELECT DISTINCT publisher FROM books ORDER BY publisher ASC;
SELECT DISTINCT class_grade FROM books ORDER BY class_grade ASC;
SELECT DISTINCT category FROM books ORDER BY category ASC;

-- 11. Retrieve authoritative unit prices for cart calculation (POST /api/cart/summary & /api/orders/whatsapp)
SELECT id, title, price_pkr
FROM books
WHERE id IN ('aq-hc-01', 'gl-art-a', 'ks-eng-6');
