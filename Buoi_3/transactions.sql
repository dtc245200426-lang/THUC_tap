-- Thuc hanh Transaction va ACID

-- 1. Khoi tao trang thai kiem thu
UPDATE accounts
SET balance = CASE account_id
    WHEN 1 THEN 10000
    WHEN 2 THEN 5000
    WHEN 3 THEN 8000
END,
version = 1
WHERE account_id IN (1, 2, 3);

SELECT * FROM accounts ORDER BY account_id;


-- 2. Giao dich chuyen tien thanh cong
BEGIN;

UPDATE accounts
SET balance = balance - 1000
WHERE account_id = 1;

UPDATE accounts
SET balance = balance + 1000
WHERE account_id = 2;

COMMIT;

SELECT * FROM accounts ORDER BY account_id;


-- 3. Huy giao dich bang ROLLBACK
BEGIN;

UPDATE accounts
SET balance = balance - 2000
WHERE account_id = 1;

UPDATE accounts
SET balance = balance + 2000
WHERE account_id = 2;

SELECT * FROM accounts ORDER BY account_id;

ROLLBACK;

SELECT * FROM accounts ORDER BY account_id;


-- 4. Kiem tra tong so du
SELECT SUM(balance) AS total_balance
FROM accounts;