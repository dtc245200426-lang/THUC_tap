# Layered Architecture và SOLID

## 1. Kiến trúc hệ thống

Hệ thống Task Management sử dụng Layered Architecture
để phân chia trách nhiệm giữa các thành phần.

## 2. Router Layer

Định nghĩa HTTP Method và API Endpoint.

## 3. Middleware Layer

Thực hiện Authentication, Authorization,
Validation, Request Logging và xử lý lỗi.

## 4. Controller Layer

Tiếp nhận HTTP Request, gọi Service
và trả HTTP Response.

Controller không thực hiện truy vấn Database trực tiếp.

## 5. Service Layer

Xử lý quy tắc nghiệp vụ, Transaction,
phân quyền và phối hợp các Repository.

## 6. Repository Layer

Thực hiện truy vấn PostgreSQL bằng
Parameterized Query.

Tách biệt truy vấn dữ liệu khỏi logic nghiệp vụ.

## 7. Infrastructure

- PostgreSQL.
- Redis.
- RabbitMQ.
- SMTP.
- Structured Logging.

## 8. Áp dụng SOLID

### Single Responsibility Principle

Mỗi module và lớp có trách nhiệm rõ ràng.

### Open/Closed Principle

Cho phép mở rộng chức năng mà hạn chế
chỉnh sửa logic hiện có.

### Liskov Substitution Principle

Các implementation thay thế phải tuân thủ
hợp đồng của interface tương ứng.

### Interface Segregation Principle

Tách interface theo nhu cầu thực tế của module.

### Dependency Inversion Principle

Service phụ thuộc vào abstraction khi phù hợp,
cho phép thay thế Repository và kiểm thử bằng Mock.

## 9. Clean Code

- Tên biến và hàm rõ ràng.
- Không lặp lại logic không cần thiết.
- Hàm có trách nhiệm cụ thể.
- Sử dụng TypeScript strict mode.
- Xử lý lỗi tập trung.
- Tách cấu hình khỏi mã nguồn.
- Viết Unit Test và Integration Test.

## 10. Kết luận

Kiến trúc phân tầng giúp hệ thống dễ kiểm thử,
bảo trì và mở rộng chức năng.
