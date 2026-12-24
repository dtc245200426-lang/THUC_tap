# BUỔI 2: CƠ SỞ DỮ LIỆU QUAN HỆ VÀ CHUẨN HÓA DATABASE

## 1. Mục tiêu

- Thiết kế cơ sở dữ liệu quan hệ.
- Xây dựng sơ đồ ERD.
- Sử dụng các ràng buộc đảm bảo toàn vẹn dữ liệu.
- Chuẩn hóa dữ liệu về dạng chuẩn 3NF.
- Thực hành các câu truy vấn SQL.

## 2. Công nghệ sử dụng

- PostgreSQL
- pgAdmin 4
- Visual Studio Code
- Mermaid
- Git và GitHub

## 3. Cấu trúc thư mục

| File | Nội dung |
|---|---|
| README.md | Tổng quan bài thực hành |
| ERD.md | Sơ đồ ERD hệ thống E-commerce |
| schema.sql | Tạo bảng và ràng buộc |
| seed.sql | Dữ liệu mẫu |
| normalization.md | Phân tích và chuẩn hóa 3NF |
| normalization.sql | Triển khai các bảng sau chuẩn hóa |
| queries.sql | Các câu truy vấn SQL |

## 4. Bài 1: Thiết kế Database E-commerce

Hệ thống gồm 5 bảng:

- users
- categories
- products
- orders
- order_items

Sử dụng PRIMARY KEY, FOREIGN KEY, UNIQUE,
NOT NULL, CHECK và DEFAULT để đảm bảo
tính toàn vẹn dữ liệu.

Bảng order_items giải quyết quan hệ nhiều-nhiều
giữa orders và products.

Chi tiết: [ERD](ERD.md).

## 5. Bài 2: Chuẩn hóa dữ liệu

Phân tích các phụ thuộc hàm và xác định
nguyên nhân vi phạm dạng chuẩn 2NF.

Dữ liệu được phân rã thành 3 bảng:

- employees
- projects
- employee_projects

Các bảng sau phân rã đáp ứng dạng chuẩn 3NF
theo các phụ thuộc hàm đã xác định.

Chi tiết: [Chuẩn hóa dữ liệu](normalization.md).

## 6. Bài 3: Truy vấn SQL

| Câu | Nội dung | Kết quả |
|---|---|---|
| 38 | Sản phẩm và danh mục | 10 sản phẩm |
| 39 | Top 5 khách hàng đã thanh toán | 5 khách hàng |
| 40 | Thống kê trạng thái đơn hàng | 12 đơn hàng |
| 41 | Sản phẩm chưa xuất hiện trong đơn hàng | 2 sản phẩm |
| 42 | Danh mục có doanh thu trên 10000 USD | Laptop: 18900 USD |

Doanh thu được tính từ các đơn hàng đã thanh toán
và không bị hủy, căn cứ theo ngày đặt hàng.

## 7. Hướng dẫn thực thi

Tạo cơ sở dữ liệu ecommerce_db.

Kết nối vào cơ sở dữ liệu vừa tạo và chạy
các file SQL theo thứ tự:

1. schema.sql
2. seed.sql
3. normalization.sql
4. queries.sql

Dữ liệu mẫu được tạo theo ngày thực thi.
Các file khởi tạo chỉ chạy một lần trên
cơ sở dữ liệu mới.

## 8. Kết luận

Đã xây dựng cơ sở dữ liệu E-commerce,
thực hiện chuẩn hóa dữ liệu về 3NF và
hoàn thành các câu truy vấn SQL theo yêu cầu.