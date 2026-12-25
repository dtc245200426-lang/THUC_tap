
# BUỔI 5: AUTHENTICATION, AUTHORIZATION VÀ BẢO MẬT BACKEND

## 1. Mục tiêu

- Hiểu cơ chế Authentication và Authorization.
- Phân biệt Session-based và Token-based Authentication.
- Hiểu cấu trúc JWT, Access Token và Refresh Token.
- Thiết kế cơ sở dữ liệu phân quyền Permission-based.
- Phân tích SQL Injection và phương pháp khắc phục.
- Tìm hiểu các cơ chế bảo mật Backend cơ bản.

## 2. Công cụ sử dụng

- Visual Studio Code.
- PostgreSQL.
- pgAdmin 4.
- Mermaid.
- Git và GitHub.

## 3. Cấu trúc bài tập

| File | Nội dung |
| --- | --- |
| README.md | Tổng quan bài tập |
| authentication.md | Xác thực danh tính và JWT |
| jwt_flow.md | Sơ đồ JWT và Refresh Token |
| authorization.md | Các mô hình phân quyền |
| sql_injection.md | Phân tích SQL Injection và khắc phục |
| ERD.md | Thiết kế cơ sở dữ liệu phân quyền |
| ERD.png | Hình ảnh sơ đồ ERD |
| schema.sql | Tạo cấu trúc cơ sở dữ liệu |
| seed.sql | Thêm dữ liệu mẫu |
| queries.sql | Truy vấn kiểm tra phân quyền |
| backend_security.md | Bảo mật Backend cơ bản |

## 4. Bài tập thực hành

### Bài 1: JWT và Refresh Token

Thiết kế sơ đồ Sequence Diagram bằng Mermaid
với ba trường hợp:

- Đăng nhập thành công và nhận bộ Token.
- Truy cập API bằng Access Token còn hạn.
- Access Token hết hạn và sử dụng Refresh Token
  để nhận bộ Token mới.

Chi tiết: [JWT Flow](jwt_flow.md)

### Bài 2: SQL Injection và khắc phục

Phân tích nguyên nhân phát sinh lỗ hổng SQL Injection
khi nối chuỗi trực tiếp vào câu lệnh SQL.

Áp dụng Parameterized Queries và Prepared Statements
để tách dữ liệu đầu vào khỏi câu lệnh SQL.

Chi tiết: [SQL Injection](sql_injection.md)

### Bài 3: Thiết kế Database Permission-based

Cơ sở dữ liệu: authorization_db.

Hệ thống gồm 5 bảng:

- users: Thông tin người dùng.
- roles: Danh sách vai trò.
- permissions: Danh sách quyền.
- user_roles: Quan hệ người dùng và vai trò.
- role_permissions: Quan hệ vai trò và quyền.

Sơ đồ ERD:

![Permission-based ERD](ERD.png)

Thiết kế hỗ trợ quan hệ nhiều - nhiều giữa người dùng
và vai trò, giữa vai trò và quyền.

## 5. Hướng dẫn chạy cơ sở dữ liệu

Tạo Database authorization_db trong PostgreSQL.

Chạy lần lượt các file:

1. schema.sql
2. seed.sql
3. queries.sql

Các truy vấn hỗ trợ:

- Hiển thị vai trò của từng người dùng.
- Hiển thị quyền của từng vai trò.
- Hiển thị quyền của từng người dùng.
- Kiểm tra quyền tạo bài viết.
- Kiểm tra quyền xóa bài viết.
- Thống kê số lượng quyền.

## 6. Bảo mật Backend

Các nội dung bảo mật:

- Password Hashing.
- SQL Injection.
- Cross-Site Scripting (XSS).
- Cross-Site Request Forgery (CSRF).
- Cross-Origin Resource Sharing (CORS).

Chi tiết: [Backend Security](backend_security.md)

## 7. Kết luận

Bài tập trình bày cơ chế xác thực danh tính,
phân quyền người dùng và các giải pháp bảo mật Backend.

Cơ sở dữ liệu được thiết kế theo mô hình Permission-based,
hỗ trợ quản lý nhiều vai trò và quyền của người dùng.

Phạm vi bài tập gồm thiết kế, mô phỏng và truy vấn
cơ sở dữ liệu, chưa triển khai Backend hoàn chỉnh.
