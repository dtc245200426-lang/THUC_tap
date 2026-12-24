-- Bai 3: Truy van SQL

-- Cau 38: Danh sach san pham va danh muc
SELECT
    p.product_id,
    p.product_name,
    c.category_name,
    p.price,
    p.stock_quantity
FROM products p
JOIN categories c
    ON p.category_id = c.category_id
ORDER BY p.product_id;


-- Cau 39: Top 5 khach hang theo tong tien da thanh toan
SELECT
    u.user_id,
    u.full_name,
    SUM(o.total_amount) AS total_paid
FROM users u
JOIN orders o
    ON u.user_id = o.user_id
WHERE o.payment_status = 'PAID'
    AND o.status <> 'CANCELLED'
GROUP BY u.user_id, u.full_name
ORDER BY total_paid DESC, u.user_id
LIMIT 5;


-- Cau 40: Thong ke trang thai don hang trong thang
SELECT
    status,
    COUNT(*) AS total_orders
FROM orders
WHERE order_date >= DATE_TRUNC('month', CURRENT_DATE)
    AND order_date < DATE_TRUNC('month', CURRENT_DATE)
        + INTERVAL '1 month'
GROUP BY status
ORDER BY total_orders DESC;


-- Cau 41: San pham chua tung xuat hien trong don hang
SELECT
    p.product_id,
    p.product_name,
    p.price,
    p.stock_quantity
FROM products p
WHERE NOT EXISTS (
    SELECT 1
    FROM order_items oi
    WHERE oi.product_id = p.product_id
)
ORDER BY p.product_id;


-- Cau 42: Danh muc co doanh thu tren 10000 USD trong nam
SELECT
    c.category_id,
    c.category_name,
    SUM(oi.quantity * oi.unit_price) AS revenue
FROM categories c
JOIN products p
    ON c.category_id = p.category_id
JOIN order_items oi
    ON p.product_id = oi.product_id
JOIN orders o
    ON oi.order_id = o.order_id
WHERE o.payment_status = 'PAID'
    AND o.status <> 'CANCELLED'
    AND o.order_date >= DATE_TRUNC('year', CURRENT_DATE)
    AND o.order_date < DATE_TRUNC('year', CURRENT_DATE)
        + INTERVAL '1 year'
GROUP BY c.category_id, c.category_name
HAVING SUM(oi.quantity * oi.unit_price) > 10000
ORDER BY revenue DESC;