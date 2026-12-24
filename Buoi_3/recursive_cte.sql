-- Bai 1: Su dung CTE de quy
-- Hien thi cay phan cap phong ban

WITH RECURSIVE department_tree AS (

    SELECT
        id,
        name,
        parent_id,
        1 AS level,
        ARRAY[id] AS path
    FROM departments
    WHERE parent_id IS NULL

    UNION ALL

    SELECT
        d.id,
        d.name,
        d.parent_id,
        dt.level + 1,
        dt.path || d.id
    FROM departments d
    JOIN department_tree dt
        ON d.parent_id = dt.id
    WHERE NOT (d.id = ANY(dt.path))
)

SELECT
    id,
    REPEAT('--- ', level - 1) || name
        AS department_name,
    parent_id,
    level
FROM department_tree
ORDER BY path;