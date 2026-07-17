\c DDMA
-- ============================================================
-- USERS - Seed data: admin, customers, restaurant partners
-- All accounts use password: Pass@1234
-- Hash: $2b$10$K7L.L8XnmjPgxl7kfpFbpe5dMkv27wWRkzPePn7OHn.DlGqG3ZJJe
-- ============================================================

-- 1. Users (auth table — no profile data)
INSERT INTO "User" (id, phone, "passwordHash", role, "createdAt") VALUES
    -- Admin
    ('usr-admin-001', '9000000001', '$2b$10$K7L.L8XnmjPgxl7kfpFbpe5dMkv27wWRkzPePn7OHn.DlGqG3ZJJe', 'ADMIN',      '2026-01-01 00:00:00'),
    -- Customers
    ('usr-cust-001',  '9111111001', '$2b$10$K7L.L8XnmjPgxl7kfpFbpe5dMkv27wWRkzPePn7OHn.DlGqG3ZJJe', 'USER',       '2026-01-10 09:00:00'),
    ('usr-cust-002',  '9111111002', '$2b$10$K7L.L8XnmjPgxl7kfpFbpe5dMkv27wWRkzPePn7OHn.DlGqG3ZJJe', 'USER',       '2026-01-12 10:30:00'),
    ('usr-cust-003',  '9111111003', '$2b$10$K7L.L8XnmjPgxl7kfpFbpe5dMkv27wWRkzPePn7OHn.DlGqG3ZJJe', 'USER',       '2026-01-15 14:00:00'),
    -- Restaurant partners
    ('usr-rest-001',  '9222222001', '$2b$10$K7L.L8XnmjPgxl7kfpFbpe5dMkv27wWRkzPePn7OHn.DlGqG3ZJJe', 'RESTAURANT', '2026-01-05 08:00:00'),
    ('usr-rest-002',  '9222222002', '$2b$10$K7L.L8XnmjPgxl7kfpFbpe5dMkv27wWRkzPePn7OHn.DlGqG3ZJJe', 'RESTAURANT', '2026-01-06 09:00:00'),
    ('usr-rest-003',  '9222222003', '$2b$10$K7L.L8XnmjPgxl7kfpFbpe5dMkv27wWRkzPePn7OHn.DlGqG3ZJJe', 'RESTAURANT', '2026-01-07 10:00:00')
ON CONFLICT (id) DO NOTHING;

-- 2. Customer profiles
INSERT INTO "CustomerProfile" (id, "userId", name, "createdAt") VALUES
    ('cpr-001', 'usr-cust-001', 'Rahul Shah',  '2026-01-10 09:00:00'),
    ('cpr-002', 'usr-cust-002', 'Priya Mehta', '2026-01-12 10:30:00'),
    ('cpr-003', 'usr-cust-003', 'Amit Kumar',  '2026-01-15 14:00:00')
ON CONFLICT (id) DO NOTHING;

-- 3. Restaurants (linked to partner user accounts)
INSERT INTO "Restaurant" (id, name, "ownerId", "createdAt") VALUES
    ('rst-001', 'Mumbai Bites',      'usr-rest-001', '2026-01-05 08:00:00'),
    ('rst-002', 'Pune Spice Corner', 'usr-rest-002', '2026-01-06 09:00:00'),
    ('rst-003', 'Delhi Dhaba',       'usr-rest-003', '2026-01-07 10:00:00')
ON CONFLICT (id) DO NOTHING;
