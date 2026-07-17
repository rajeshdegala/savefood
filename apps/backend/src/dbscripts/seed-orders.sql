\c DDMA
-- ============================================================
-- ORDERS & PAYMENTS - Customer orders with payment records
-- Depends on: seed-users.sql, seed-deals.sql
-- ============================================================

-- 1. Orders (mix of all statuses)
INSERT INTO "Order" (id, "userId", "dealId", quantity, amount, status, "pickupCode", "pickupAt", "createdAt") VALUES
    -- Rahul Shah (usr-cust-001)
    ('ord-001', 'usr-cust-001', 'deal-001', 2, 240,  'CONFIRMED',       'PICK-001', NULL,                    '2026-06-14 13:00:00'),
    ('ord-002', 'usr-cust-001', 'deal-005', 1,  90,  'PICKED_UP',       'PICK-002', '2026-06-14 19:00:00',  '2026-06-14 12:00:00'),
    ('ord-007', 'usr-cust-001', 'deal-007', 2, 140,  'CANCELLED',       NULL,       NULL,                    '2026-06-13 22:00:00'),
    -- Priya Mehta (usr-cust-002)
    ('ord-003', 'usr-cust-002', 'deal-002', 3, 240,  'CONFIRMED',       'PICK-003', NULL,                    '2026-06-14 14:00:00'),
    ('ord-004', 'usr-cust-002', 'deal-008', 2, 260,  'PENDING_PAYMENT', NULL,       NULL,                    '2026-06-14 15:30:00'),
    ('ord-008', 'usr-cust-002', 'deal-001', 1, 120,  'PENDING_PAYMENT', NULL,       NULL,                    '2026-06-14 16:00:00'),
    -- Amit Kumar (usr-cust-003)
    ('ord-005', 'usr-cust-003', 'deal-006', 1, 180,  'PICKED_UP',       'PICK-005', '2026-06-14 20:00:00',  '2026-06-14 13:30:00'),
    ('ord-006', 'usr-cust-003', 'deal-009', 4, 400,  'CONFIRMED',       'PICK-006', NULL,                    '2026-06-14 14:30:00')
ON CONFLICT (id) DO NOTHING;

-- 2. Payments (RAZORPAY — one payment per order)
INSERT INTO "Payment" (id, "orderId", provider, "providerRef", status, "createdAt") VALUES
    -- Captured (successful payments)
    ('pay-001', 'ord-001', 'RAZORPAY', 'pay_Rp001Abc123XYZ', 'CAPTURED', '2026-06-14 13:01:00'),
    ('pay-002', 'ord-002', 'RAZORPAY', 'pay_Rp002Abc123XYZ', 'CAPTURED', '2026-06-14 12:01:00'),
    ('pay-003', 'ord-003', 'RAZORPAY', 'pay_Rp003Abc123XYZ', 'CAPTURED', '2026-06-14 14:01:00'),
    ('pay-005', 'ord-005', 'RAZORPAY', 'pay_Rp005Abc123XYZ', 'CAPTURED', '2026-06-14 13:31:00'),
    ('pay-006', 'ord-006', 'RAZORPAY', 'pay_Rp006Abc123XYZ', 'CAPTURED', '2026-06-14 14:31:00'),
    -- Refunded (cancelled order)
    ('pay-007', 'ord-007', 'RAZORPAY', 'pay_Rp007Abc123XYZ', 'REFUNDED', '2026-06-13 22:01:00'),
    -- Created (awaiting payment)
    ('pay-004', 'ord-004', 'RAZORPAY', NULL,                  'CREATED',  '2026-06-14 15:31:00'),
    ('pay-008', 'ord-008', 'RAZORPAY', NULL,                  'CREATED',  '2026-06-14 16:01:00')
ON CONFLICT (id) DO NOTHING;
