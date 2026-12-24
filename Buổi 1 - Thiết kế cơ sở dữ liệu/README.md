# BUỔI 1 - PROJECT MANAGEMENT DATABASE

## 1. Mục tiêu
Thiết kế cơ sở dữ liệu cho hệ thống quản lý dự án,
thành viên, nhiệm vụ và báo cáo công việc.

## 2. Công nghệ sử dụng
- PostgreSQL
- pgAdmin 4
- Visual Studio Code
- Git
- GitHub

## 3. Cấu trúc cơ sở dữ liệu
- users: Quản lý người dùng.
- projects: Quản lý dự án.
- project_members: Quản lý thành viên dự án.
- tasks: Quản lý nhiệm vụ.
- task_reports: Quản lý báo cáo công việc.
- task_dependencies: Quản lý nhiệm vụ phụ thuộc.

## 4. Sơ đồ ERD
![Database ERD](ERD.png)

## 5. Cấu trúc mã nguồn
- schema.sql: Cấu trúc cơ sở dữ liệu.
- seed.sql: Dữ liệu mẫu.
- queries.sql: Các truy vấn nghiệp vụ.
- ERD.pgerd: File thiết kế ERD.
- ERD.png: Hình ảnh ERD.

## 6. Hướng dẫn sử dụng
1. Tạo Database mới trong PostgreSQL.
2. Kết nối Database bằng psql.
3. Thiết lập client encoding UTF8.
4. Chạy schema.sql.
5. Chạy seed.sql.
6. Thiết lập search_path TO public.
7. Chạy queries.sql.

## 7. Kết quả nghiệm chứng
- 6 bảng dữ liệu.
- 15 bản ghi mẫu.
- 48 ràng buộc theo kết quả thống kê.
- Khôi phục thành công cấu trúc và dữ liệu.
- Mô phỏng logic phân quyền bằng CASE WHEN.

## 8. Phạm vi và hạn chế
- Chủ dự án: FULL_EDIT.
- Người tạo nhiệm vụ: FULL_EDIT.
- Người nhận nhiệm vụ: STATUS_REPORT_ONLY.
- Quyền truy cập phụ thuộc vai trò và tư cách thành viên.
- Chưa triển khai cơ chế thực thi phân quyền thực tế.
- Cần kiểm tra đầy đủ các ràng buộc nghiệp vụ.