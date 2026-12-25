# BÀI 3: THIẾT KẾ DATABASE PHÂN QUYỀN

## 1. Sơ đồ ERD

```mermaid
erDiagram
    USERS ||--o{ USER_ROLES : has
    ROLES ||--o{ USER_ROLES : assigned
    ROLES ||--o{ ROLE_PERMISSIONS : contains
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : granted

    USERS {
        int id PK
        varchar username UK
        varchar email UK
        varchar password_hash
        boolean is_active
        timestamp created_at
    }

    ROLES {
        int id PK
        varchar name UK
        text description
    }

    PERMISSIONS {
        int id PK
        varchar code UK
        text description
    }

    USER_ROLES {
        int user_id PK, FK
        int role_id PK, FK
        timestamp assigned_at
    }

    ROLE_PERMISSIONS {
        int role_id PK, FK
        int permission_id PK, FK
        timestamp granted_at
    }
```

## 2. Giải thích các quan hệ

### Users - Roles

Quan hệ nhiều - nhiều (N-N).

Một người dùng có thể có nhiều vai trò.
Một vai trò có thể được gán cho nhiều người dùng.

Bảng trung gian: user_roles.

### Roles - Permissions

Quan hệ nhiều - nhiều (N-N).

Một vai trò có thể có nhiều quyền.
Một quyền có thể thuộc nhiều vai trò.

Bảng trung gian: role_permissions.

## 3. Khóa chính và khóa ngoại

- PK: Primary Key - Khóa chính.
- FK: Foreign Key - Khóa ngoại.
- UK: Unique Key - Khóa duy nhất.

Bảng user_roles sử dụng khóa chính kết hợp
(user_id, role_id).

Bảng role_permissions sử dụng khóa chính kết hợp
(role_id, permission_id).

Khóa chính kết hợp giúp ngăn việc gán trùng
vai trò hoặc quyền trong hệ thống.

## 4. Kết luận

Cơ sở dữ liệu đáp ứng mô hình Permission-based
với đầy đủ các bảng trung gian cho quan hệ N-N.
