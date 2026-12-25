-- 1. Danh sach nguoi dung va vai tro
SELECT
    u.id,
    u.username,
    r.name AS role
FROM users u
JOIN user_roles ur ON u.id = ur.user_id
JOIN roles r ON ur.role_id = r.id
ORDER BY u.id, r.name;

-- 2. Danh sach quyen cua tung vai tro
SELECT
    r.name AS role,
    p.code AS permission
FROM roles r
JOIN role_permissions rp ON r.id = rp.role_id
JOIN permissions p ON rp.permission_id = p.id
ORDER BY r.name, p.code;

-- 3. Danh sach quyen cua tung nguoi dung
SELECT DISTINCT
    u.username,
    p.code AS permission
FROM users u
JOIN user_roles ur ON u.id = ur.user_id
JOIN role_permissions rp ON ur.role_id = rp.role_id
JOIN permissions p ON rp.permission_id = p.id
WHERE u.is_active = TRUE
ORDER BY u.username, p.code;

-- 4. Kiem tra quyen xoa bai viet
SELECT
    u.username,
    CASE
        WHEN u.is_active AND EXISTS (
            SELECT 1
            FROM user_roles ur
            JOIN role_permissions rp
                ON ur.role_id = rp.role_id
            JOIN permissions p
                ON rp.permission_id = p.id
            WHERE ur.user_id = u.id
            AND p.code = 'DELETE_POST'
        )
        THEN 'ALLOWED'
        ELSE 'DENIED'
    END AS delete_post
FROM users u
ORDER BY u.id;

-- 5. Kiem tra quyen tao bai viet
SELECT
    u.username,
    CASE
        WHEN u.is_active AND EXISTS (
            SELECT 1
            FROM user_roles ur
            JOIN role_permissions rp
                ON ur.role_id = rp.role_id
            JOIN permissions p
                ON rp.permission_id = p.id
            WHERE ur.user_id = u.id
            AND p.code = 'CREATE_POST'
        )
        THEN 'ALLOWED'
        ELSE 'DENIED'
    END AS create_post
FROM users u
ORDER BY u.id;

-- 6. Tong so quyen cua tung nguoi dung
SELECT
    u.username,
    COUNT(DISTINCT rp.permission_id) AS total_permissions
FROM users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
LEFT JOIN role_permissions rp ON ur.role_id = rp.role_id
GROUP BY u.id, u.username
ORDER BY u.id;