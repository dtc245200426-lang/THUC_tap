# AUTHORIZATION - PHÂN QUYỀN NGƯỜI DÙNG

## 1. Khái niệm

Authorization là quá trình xác định người dùng
được phép thực hiện những hành động nào
sau khi đã xác thực danh tính thành công.

## 2. Các mô hình phân quyền

### 2.1. Role-Based Access Control (RBAC)

Phân quyền dựa trên vai trò của người dùng.

Ví dụ:
- ADMIN: Quản trị viên.
- EDITOR: Biên tập viên.
- USER: Người dùng thông thường.

### 2.2. Permission-Based Access Control

Phân quyền dựa trên các quyền thao tác cụ thể.

Ví dụ:
- READ_POST
- CREATE_POST
- UPDATE_POST
- DELETE_POST
- CREATE_COMMENT
- DELETE_COMMENT
- MANAGE_USERS

Mỗi vai trò được gán một hoặc nhiều quyền.
Mỗi người dùng có thể có nhiều vai trò.

### 2.3. Attribute-Based Access Control (ABAC)

Phân quyền dựa trên các thuộc tính của người dùng,
tài nguyên và điều kiện truy cập.

Ví dụ: Người dùng chỉ được sửa bài viết
do chính mình tạo ra.

## 3. So sánh các mô hình

| Tiêu chí | RBAC | Permission-based | ABAC |
|---|---|---|---|
| Cơ sở phân quyền | Vai trò | Quyền cụ thể | Thuộc tính |
| Tính linh hoạt | Trung bình | Cao | Rất cao |
| Độ phức tạp | Thấp | Trung bình | Cao |

## 4. Thiết kế cơ sở dữ liệu

Hệ thống sử dụng 5 bảng:

- users
- roles
- permissions
- user_roles
- role_permissions

Quan hệ giữa users và roles là N-N.

Quan hệ giữa roles và permissions là N-N.

## 5. Ma trận phân quyền

| Permission | ADMIN | EDITOR | USER |
|---|---|---|---|
| READ_POST | Yes | Yes | Yes |
| CREATE_POST | Yes | Yes | No |
| UPDATE_POST | Yes | Yes | No |
| DELETE_POST | Yes | No | No |
| CREATE_COMMENT | Yes | Yes | Yes |
| DELETE_COMMENT | Yes | No | No |
| MANAGE_USERS | Yes | No | No |

## 6. Nguyên tắc bảo mật

- Mặc định từ chối nếu không có quyền.
- Chỉ cấp quyền tối thiểu cần thiết.
- Kiểm tra quyền tại Backend.
- Không chỉ dựa vào việc ẩn nút trên Frontend.
- Trả về 401 nếu chưa xác thực hợp lệ.
- Trả về 403 nếu không có quyền truy cập.

## 7. Kết luận

Mô hình Permission-based giúp quản lý quyền
linh hoạt và dễ mở rộng.

Quản trị viên có thể điều chỉnh quyền của
từng vai trò mà không cần thay đổi logic
kiểm tra quyền tương ứng trong mã nguồn.
