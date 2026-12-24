-- Buoi 3: SQL nang cao, Transaction va toi uu truy van

BEGIN;

-- 1. Departments
CREATE TABLE departments (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    parent_id INT,

    FOREIGN KEY (parent_id)
        REFERENCES departments(id)
);

-- 2. Employee sales
CREATE TABLE employee_sales (
    employee_id INT,
    sales_date DATE,
    amount DECIMAL(10,2)
);

-- 3. Orders
CREATE TABLE orders (
    order_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    status VARCHAR(20) NOT NULL,
    order_date TIMESTAMP NOT NULL,
    total_amount NUMERIC(12,2) NOT NULL,

    CHECK (total_amount >= 0)
);

CREATE INDEX idx_orders_status
    ON orders(status);

CREATE INDEX idx_orders_date
    ON orders(order_date);

-- 4. Accounts
CREATE TABLE accounts (
    account_id INT PRIMARY KEY,
    account_name VARCHAR(100) NOT NULL,
    balance NUMERIC(14,2) NOT NULL,
    version INT NOT NULL DEFAULT 1,

    CHECK (balance >= 0),
    CHECK (version > 0)
);

COMMIT;