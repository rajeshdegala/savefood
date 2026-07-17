\c DDMA
-- ============================================================
-- DEALS - Surplus food deals across 3 restaurants
-- Depends on: seed-users.sql (restaurants must exist)
-- ============================================================

-- Deals per restaurant
-- Mumbai Bites     (rst-001) → deal-001 to deal-004
-- Pune Spice Corner(rst-002) → deal-005 to deal-007
-- Delhi Dhaba      (rst-003) → deal-008 to deal-010

INSERT INTO "Deal" (id, title, quantity, price, "expiresAt", status, "restaurantId", "createdAt") VALUES
    -- Mumbai Bites (rst-001)
    ('deal-001', 'Leftover Biryani Box',     15, 120, '2026-07-15 22:00:00', 'ACTIVE',  'rst-001', '2026-06-14 10:00:00'),
    ('deal-002', 'Vada Pav Combo 6-Pack',    30,  80, '2026-07-01 20:00:00', 'ACTIVE',  'rst-001', '2026-06-14 10:30:00'),
    ('deal-003', 'Day-End Thali',             5, 150, '2026-05-30 21:00:00', 'EXPIRED', 'rst-001', '2026-05-30 09:00:00'),
    ('deal-004', 'Fresh Bread Assortment',   20,  60, '2026-07-20 18:00:00', 'PAUSED',  'rst-001', '2026-06-10 08:00:00'),
    -- Pune Spice Corner (rst-002)
    ('deal-005', 'Surplus Misal Pav',        12,  90, '2026-07-10 21:00:00', 'ACTIVE',  'rst-002', '2026-06-14 11:00:00'),
    ('deal-006', 'Pav Bhaji Platter',         8, 180, '2026-06-30 22:00:00', 'ACTIVE',  'rst-002', '2026-06-14 11:30:00'),
    ('deal-007', 'Yesterday Dosa Bundle',    20,  70, '2026-07-05 09:00:00', 'ACTIVE',  'rst-002', '2026-06-13 21:00:00'),
    -- Delhi Dhaba (rst-003)
    ('deal-008', 'Mixed Dal Combo',          10, 130, '2026-07-12 21:30:00', 'ACTIVE',  'rst-003', '2026-06-14 12:00:00'),
    ('deal-009', 'Butter Naan Bundle x5',    25, 100, '2026-06-28 22:00:00', 'ACTIVE',  'rst-003', '2026-06-14 12:30:00'),
    ('deal-010', 'Surplus Chole Bhature',     6, 110, '2026-06-10 20:00:00', 'EXPIRED', 'rst-003', '2026-06-10 10:00:00')
ON CONFLICT (id) DO NOTHING;
