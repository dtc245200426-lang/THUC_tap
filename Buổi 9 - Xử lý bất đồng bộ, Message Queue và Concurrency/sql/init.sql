CREATE TABLE IF NOT EXISTS accounts (
    id INTEGER PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    balance INTEGER NOT NULL CHECK (balance >= 0),
    version INTEGER NOT NULL DEFAULT 0
);

INSERT INTO accounts (id, username, balance, version)
VALUES
    (1, 'Nguyen Van An', 100, 0),
    (2, 'Tran Van Binh', 200, 0)
ON CONFLICT (id) DO NOTHING;
