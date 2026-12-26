CREATE TABLE IF NOT EXISTS idempotency_keys (
    idempotency_key VARCHAR(100) PRIMARY KEY,
    account_id INTEGER NOT NULL,
    amount INTEGER NOT NULL CHECK (amount > 0),
    status VARCHAR(20) NOT NULL,
    response JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CHECK (status IN ('PROCESSING', 'COMPLETED')),

    CHECK (
        (status = 'PROCESSING' AND response IS NULL)
        OR
        (status = 'COMPLETED' AND response IS NOT NULL)
    )
);
