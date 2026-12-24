-- Du lieu mau he thong E-commerce

BEGIN;

-- 1. Users
INSERT INTO users (full_name, email, phone, address, role)
VALUES
('Nguyễn Văn An', 'an@example.com', '0900000001', 'Hà Nội', 'ADMIN'),
('Trần Văn Bình', 'binh@example.com', '0900000002', 'Bắc Ninh', 'CUSTOMER'),
('Lê Thị Hoa', 'hoa@example.com', '0900000003', 'Hà Nội', 'CUSTOMER'),
('Phạm Văn Minh', 'minh@example.com', '0900000004', 'Thái Nguyên', 'CUSTOMER'),
('Nguyễn Thị Lan', 'lan@example.com', '0900000005', 'Hải Phòng', 'CUSTOMER'),
('Hoàng Văn Nam', 'nam@example.com', '0900000006', 'Bắc Ninh', 'CUSTOMER'),
('Đỗ Thị Mai', 'mai@example.com', '0900000007', 'Hà Nội', 'CUSTOMER');

-- 2. Categories
INSERT INTO categories (category_name, description)
VALUES
('Laptop', 'Máy tính xách tay'),
('Smartphone', 'Điện thoại thông minh'),
('Accessories', 'Phụ kiện điện tử'),
('Monitor', 'Màn hình máy tính');

-- 3. Products
INSERT INTO products
(category_id, product_name, price, stock_quantity)
VALUES
(1, 'Dell XPS 15', 1800, 30),
(1, 'MacBook Pro', 2500, 20),
(1, 'Lenovo ThinkPad', 1200, 40),
(2, 'iPhone 16', 1000, 50),
(2, 'Samsung Galaxy S24', 900, 45),
(3, 'Logitech Mouse', 50, 100),
(3, 'Mechanical Keyboard', 120, 80),
(3, 'USB-C Hub', 60, 70),
(4, 'Dell Monitor 27', 350, 25),
(4, 'LG Monitor 32', 500, 20);

-- 4. Orders
INSERT INTO orders
(user_id, order_date, status, payment_status)
VALUES
(2, CURRENT_DATE, 'DELIVERED', 'PAID'),
(3, CURRENT_DATE, 'DELIVERED', 'PAID'),
(4, CURRENT_DATE, 'PROCESSING', 'PAID'),
(5, CURRENT_DATE, 'DELIVERED', 'PAID'),
(6, CURRENT_DATE, 'PROCESSING', 'UNPAID'),
(7, CURRENT_DATE, 'CANCELLED', 'UNPAID'),
(2, CURRENT_DATE, 'DELIVERED', 'PAID'),
(3, CURRENT_DATE, 'PROCESSING', 'PAID'),
(4, CURRENT_DATE, 'DELIVERED', 'PAID'),
(5, CURRENT_DATE, 'CANCELLED', 'REFUNDED'),
(6, CURRENT_DATE, 'DELIVERED', 'PAID'),
(7, CURRENT_DATE, 'DELIVERED', 'PAID');

-- 5. Order items
INSERT INTO order_items
(order_id, product_id, quantity, unit_price)
VALUES
(1, 1, 2, 1800),
(1, 6, 2, 50),
(2, 2, 2, 2500),
(2, 7, 1, 120),
(3, 3, 3, 1200),
(3, 6, 3, 50),
(4, 4, 2, 1000),
(5, 5, 1, 900),
(5, 7, 1, 120),
(6, 1, 1, 1800),
(7, 2, 1, 2500),
(7, 9, 2, 350),
(8, 4, 1, 1000),
(9, 3, 2, 1200),
(9, 6, 2, 50),
(10, 5, 2, 900),
(11, 1, 1, 1800),
(12, 9, 1, 350);

-- 6. Cap nhat tong tien don hang
UPDATE orders o
SET total_amount = (
    SELECT SUM(oi.quantity * oi.unit_price)
    FROM order_items oi
    WHERE oi.order_id = o.order_id
);

COMMIT;