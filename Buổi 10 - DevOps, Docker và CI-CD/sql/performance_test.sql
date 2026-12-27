BEGIN;

INSERT INTO users (
    email, password_hash, full_name
)
VALUES (
    gen_random_uuid()::text || '@example.test',
    'test-only',
    'Performance Test User'
)
RETURNING id AS demo_user_id
\gset

INSERT INTO projects (
    name, description, created_by
)
VALUES (
    'Performance Test Project',
    'Temporary project for query optimization',
    :'demo_user_id'::UUID
)
RETURNING id AS demo_project_id
\gset

INSERT INTO project_members (
    project_id, user_id, role
)
VALUES (
    :'demo_project_id'::UUID,
    :'demo_user_id'::UUID,
    'OWNER'
);

INSERT INTO tasks (
    project_id,
    title,
    description,
    status,
    assignee_id,
    created_by,
    due_at,
    created_at
)
SELECT
    :'demo_project_id'::UUID,

    CASE
        WHEN n % 500 = 0
        THEN 'Special needle task ' || n
        ELSE 'Task ' || n
    END,

    'Task description ' || n,

    CASE
        WHEN n % 3 = 0 THEN 'TODO'
        WHEN n % 3 = 1 THEN 'IN_PROGRESS'
        ELSE 'DONE'
    END::task_status,

    :'demo_user_id'::UUID,
    :'demo_user_id'::UUID,

    CURRENT_TIMESTAMP
        + (n % 30) * INTERVAL '1 day',

    CURRENT_TIMESTAMP
        - n * INTERVAL '1 minute'

FROM generate_series(1, 5000) AS n;

ANALYZE tasks;

\echo === TOTAL TEST TASKS ===

SELECT COUNT(*)
FROM tasks
WHERE project_id = :'demo_project_id'::UUID;

\echo === QUERY 1: PAGINATION ===

EXPLAIN (ANALYZE, BUFFERS)
SELECT id, title, status, created_at
FROM tasks
WHERE project_id = :'demo_project_id'::UUID
ORDER BY created_at DESC, id DESC
LIMIT 20 OFFSET 0;

\echo === QUERY 2: FILTER BY STATUS ===

EXPLAIN (ANALYZE, BUFFERS)
SELECT id, title, status
FROM tasks
WHERE project_id = :'demo_project_id'::UUID
  AND status = 'TODO'
ORDER BY created_at DESC
LIMIT 20;

\echo === QUERY 3: ASSIGNEE AND DUE DATE ===

EXPLAIN (ANALYZE, BUFFERS)
SELECT id, title, due_at
FROM tasks
WHERE project_id = :'demo_project_id'::UUID
  AND assignee_id = :'demo_user_id'::UUID
  AND due_at <= CURRENT_TIMESTAMP
      + INTERVAL '7 days'
ORDER BY due_at
LIMIT 20;

\echo === QUERY 4: TEXT SEARCH ===

EXPLAIN (ANALYZE, BUFFERS)
SELECT id, title, description
FROM tasks
WHERE project_id = :'demo_project_id'::UUID
  AND (
      title ILIKE '%needle%'
      OR description ILIKE '%needle%'
  )
LIMIT 20;

ROLLBACK;

\echo === PERFORMANCE TEST COMPLETED ===
