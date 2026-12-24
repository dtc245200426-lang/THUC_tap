-- Du lieu mau Buoi 3

BEGIN;

-- 1. Departments
INSERT INTO departments (id, name, parent_id)
VALUES
(1, 'Ban Giám đốc', NULL),
(2, 'Phòng Kỹ thuật', 1),
(3, 'Phòng Kinh doanh', 1),
(4, 'Phòng Nhân sự', 1),
(5, 'Tổ Backend', 2),
(6, 'Tổ Frontend', 2),
(7, 'Tổ Sales', 3),
(8, 'Tổ Tuyển dụng', 4),
(9, 'Nhóm Database', 5),
(10, 'Nhóm API', 5);

-- 2. Employee sales
INSERT INTO employee_sales
(employee_id, sales_date, amount)
VALUES
(101, '2026-09-05', 2000),
(101, '2026-09-20', 1000),
(101, '2026-10-10', 4000),
(101, '2026-11-10', 5000),
(101, '2026-12-10', 6000),

(102, '2026-09-10', 2000),
(102, '2026-10-10', 3000),
(102, '2026-11-10', 4000),
(102, '2026-12-10', 5000),

(103, '2026-09-10', 3000),
(103, '2026-10-10', 3000),
(103, '2026-11-10', 4000),
(103, '2026-12-10', 4000),

(104, '2026-09-10', 1000),
(104, '2026-10-10', 2000),
(104, '2026-11-10', 3000),
(104, '2026-12-10', 4000),

(105, '2026-09-10', 1000),
(105, '2026-10-10', 1500),
(105, '2026-11-10', 2000),
(105, '2026-12-10', 2500);

-- 3. Accounts
INSERT INTO accounts
(account_id, account_name, balance)
VALUES
(1, 'Account A', 10000),
(2, 'Account B', 5000),
(3, 'Account C', 8000);

-- 4. Orders
INSERT INTO orders
(status, order_date, total_amount)
SELECT
    CASE
        WHEN n % 10 = 0 THEN 'CANCELLED'
        WHEN n % 10 < 3 THEN 'PENDING'
        ELSE 'COMPLETED'
    END,
    TIMESTAMP '2024-01-01'
        + (n % 1096) * INTERVAL '1 day',
    ((n % 10000) + 100)::NUMERIC / 10
FROM generate_series(1, 100000) AS g(n);

COMMIT;

ANALYZE;