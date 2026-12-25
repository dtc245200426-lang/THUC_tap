BEGIN;

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Users
INSERT INTO users (username, email, password_hash)
VALUES
    ('admin', 'admin@example.com',
     crypt('DemoAdmin@2026', gen_salt('bf', 12))),

    ('editor', 'editor@example.com',
     crypt('DemoEditor@2026', gen_salt('bf', 12))),

    ('user01', 'user01@example.com',
     crypt('DemoUser01@2026', gen_salt('bf', 12))),

    ('user02', 'user02@example.com',
     crypt('DemoUser02@2026', gen_salt('bf', 12)));

-- 2. Roles
INSERT INTO roles (name, description)
VALUES
    ('ADMIN', 'Quan tri vien'),
    ('EDITOR', 'Bien tap vien'),
    ('USER', 'Nguoi dung thong thuong');

-- 3. Permissions
INSERT INTO permissions (code, description)
VALUES
    ('READ_POST', 'Xem bai viet'),
    ('CREATE_POST', 'Tao bai viet'),
    ('UPDATE_POST', 'Cap nhat bai viet'),
    ('DELETE_POST', 'Xoa bai viet'),
    ('CREATE_COMMENT', 'Tao binh luan'),
    ('DELETE_COMMENT', 'Xoa binh luan'),
    ('MANAGE_USERS', 'Quan ly nguoi dung');

-- 4. User roles
INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id
FROM (
    VALUES
        ('admin', 'ADMIN'),
        ('editor', 'EDITOR'),
        ('user01', 'USER'),
        ('user02', 'EDITOR'),
        ('user02', 'USER')
) AS v(username, role_name)
JOIN users u ON u.username = v.username
JOIN roles r ON r.name = v.role_name;

-- 5. ADMIN permissions
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.name = 'ADMIN';

-- 6. EDITOR permissions
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.name = 'EDITOR'
AND p.code IN (
    'READ_POST',
    'CREATE_POST',
    'UPDATE_POST',
    'CREATE_COMMENT'
);

-- 7. USER permissions
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.name = 'USER'
AND p.code IN (
    'READ_POST',
    'CREATE_COMMENT'
);

COMMIT;