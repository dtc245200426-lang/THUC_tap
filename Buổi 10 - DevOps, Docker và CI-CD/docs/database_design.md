# Thiết kế cơ sở dữ liệu - Task Management System

## 1. Mục tiêu

Thiết kế cơ sở dữ liệu quan hệ PostgreSQL
cho hệ thống quản lý công việc nâng cao.

Cơ sở dữ liệu hỗ trợ xác thực, quản lý dự án,
thành viên, công việc, lịch sử thay đổi
và thông báo bất đồng bộ.

## 2. Các bảng dữ liệu

### users

- id: Khóa chính UUID.
- email: Địa chỉ email duy nhất.
- password_hash: Mật khẩu đã băm.
- full_name: Họ và tên.
- created_at: Thời điểm tạo tài khoản.
- updated_at: Thời điểm cập nhật.

### refresh_tokens

- id: Mã phiên đăng nhập UUID.
- user_id: Khóa ngoại đến users.
- token_hash: Giá trị băm của Refresh Token.
- expires_at: Thời gian hết hạn.
- revoked_at: Thời điểm thu hồi phiên.
- created_at: Thời điểm tạo phiên.
- rotated_at: Thời điểm thay đổi Refresh Token.

### projects

- id: Khóa chính UUID.
- name: Tên dự án.
- description: Mô tả dự án.
- created_by: Người tạo dự án.
- created_at: Thời điểm tạo.
- updated_at: Thời điểm cập nhật.

### project_members

- project_id: Khóa ngoại đến projects.
- user_id: Khóa ngoại đến users.
- role: OWNER hoặc MEMBER.
- joined_at: Thời điểm tham gia.

Khóa chính kết hợp project_id và user_id.

Mỗi dự án phải có một OWNER.
Quy tắc này được bảo vệ bằng Index duy nhất
và nghiệp vụ tạo dự án trong Transaction.

### tasks

- id: Khóa chính UUID.
- project_id: Dự án chứa công việc.
- title: Tiêu đề công việc.
- description: Mô tả công việc.
- status: TODO, IN_PROGRESS hoặc DONE.
- assignee_id: Người được giao công việc.
- created_by: Người tạo công việc.
- due_at: Thời hạn hoàn thành.
- version: Phiên bản dữ liệu.
- created_at: Thời gian tạo.
- updated_at: Thời gian cập nhật.

Người được giao công việc phải là
thành viên của dự án tương ứng.

### activity_logs

- id: Khóa chính.
- task_id: Công việc liên quan.
- actor_id: Người thực hiện thay đổi.
- action: Loại thao tác.
- old_status: Trạng thái trước khi thay đổi.
- new_status: Trạng thái sau khi thay đổi.
- created_at: Thời điểm thực hiện.

### notification_outbox

- id: Mã sự kiện UUID.
- task_id: Công việc liên quan.
- event_type: Loại sự kiện.
- payload: Nội dung sự kiện dạng JSONB.
- attempts: Số lần thử xử lý.
- next_attempt_at: Thời điểm thử tiếp theo.
- published_at: Thời điểm gửi đến Message Queue.
- created_at: Thời điểm tạo sự kiện.

### notification_deliveries

- event_id: Khóa chính, tham chiếu sự kiện Outbox.
- delivered_at: Thời điểm xử lý gửi email thành công.

### schema_migrations

- version: Phiên bản Migration.
- applied_at: Thời điểm áp dụng Migration.

## 3. Quan hệ giữa các bảng

- User và Refresh Token: One-to-Many.
- User và Project: One-to-Many theo người tạo.
- User và Project: Many-to-Many qua project_members.
- Project và Task: One-to-Many.
- Task và Activity Log: One-to-Many.
- Task và Notification Outbox: One-to-Many.
- Notification Outbox và Delivery: One-to-Zero-or-One.

## 4. Chuẩn hóa cơ sở dữ liệu

### First Normal Form - 1NF

Mỗi trường dữ liệu nghiệp vụ lưu một giá trị
nguyên tử và không chứa nhóm dữ liệu lặp.

Danh sách thành viên không được lưu trực tiếp
dưới dạng chuỗi trong bảng projects.

### Second Normal Form - 2NF

Các thuộc tính không khóa phụ thuộc đầy đủ
vào khóa chính.

Trong project_members, role phụ thuộc vào
cả project_id và user_id.

### Third Normal Form - 3NF

Các thuộc tính không khóa không phụ thuộc
bắc cầu vào thuộc tính không khóa khác.

Thông tin người dùng được lưu trong users,
không sao chép vào projects hoặc tasks.

Thông tin dự án được lưu trong projects,
không sao chép tên dự án vào tasks.

Payload JSONB trong Outbox là bản chụp sự kiện
phục vụ truyền tin bất đồng bộ, không thay thế
dữ liệu nghiệp vụ quan hệ đã chuẩn hóa.

## 5. Ràng buộc toàn vẹn

- Primary Key đảm bảo định danh duy nhất.
- Foreign Key bảo vệ quan hệ giữa các bảng.
- UNIQUE ngăn email và thành viên trùng lặp.
- CHECK kiểm tra dữ liệu hợp lệ.
- NOT NULL bảo vệ các thuộc tính bắt buộc.
- Composite Foreign Key bảo đảm người được
  giao Task thuộc đúng Project.

## 6. Thiết kế Index

Tạo Index cho các truy vấn thường xuyên:

- Email người dùng.
- Danh sách dự án theo thành viên.
- Danh sách Task theo Project.
- Task theo trạng thái.
- Task theo người được giao.
- Task theo thời hạn.
- Activity Log theo Task và thời gian.
- Sự kiện Outbox đang chờ xử lý.

Sử dụng PostgreSQL pg_trgm để hỗ trợ
tìm kiếm theo nội dung tiêu đề và mô tả.

## 7. Phân quyền nghiệp vụ

OWNER có quyền:

- Cập nhật và xóa dự án.
- Quản lý thành viên dự án.
- Tạo và quản lý công việc.

MEMBER có quyền:

- Xem dự án mình tham gia.
- Xem và tạo công việc trong dự án.
- Cập nhật trạng thái công việc theo
  quyền được xác định trong Service.

Người không thuộc dự án không được
truy cập dữ liệu của dự án đó.

## 8. Bảo mật dữ liệu

Mật khẩu được băm bằng bcrypt.

Refresh Token chỉ lưu giá trị băm trong Database.

Access Token liên kết với phiên đăng nhập.
Khi đăng xuất, phiên bị thu hồi để ngăn sử dụng
tiếp Token của phiên đó.

Các truy vấn sử dụng tham số hóa để tránh SQL Injection.

## 9. Concurrency Control

Cột version trong tasks hỗ trợ phát hiện
xung đột cập nhật đồng thời.

Transaction được sử dụng khi tạo dự án,
cập nhật trạng thái, ghi Activity Log
và tạo sự kiện Notification Outbox.

## 10. Kết luận

Cơ sở dữ liệu được thiết kế theo mô hình quan hệ,
áp dụng chuẩn hóa 3NF, ràng buộc toàn vẹn,
Index và Transaction nhằm bảo đảm tính nhất quán,
bảo mật và khả năng mở rộng.

## 11. Entity Relationship Diagram

![Database ERD](../diagrams/database_erd.svg)

[Mermaid Source](../diagrams/database_erd.mmd)
