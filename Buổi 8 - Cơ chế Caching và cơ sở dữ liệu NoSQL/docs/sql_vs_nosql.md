# So sánh SQL và NoSQL

## 1. SQL Database

SQL Database là hệ quản trị cơ sở dữ liệu quan hệ,
tổ chức dữ liệu thành các bảng gồm hàng và cột.

Ví dụ:

- PostgreSQL.
- MySQL.
- SQL Server.
- Oracle Database.

## 2. NoSQL Database

NoSQL (Not Only SQL) là nhóm cơ sở dữ liệu
không giới hạn ở mô hình quan hệ truyền thống.

Các loại NoSQL phổ biến:

- Key-Value Store: Redis.
- Document Store: MongoDB.
- Wide-Column Store: Cassandra.
- Graph Database: Neo4j.

## 3. So sánh SQL và NoSQL

| Tiêu chí | SQL | NoSQL |
|---|---|---|
| Cấu trúc dữ liệu | Table, Row, Column | Document, Key-Value, Graph |
| Schema | Thường được định nghĩa trước | Thường linh hoạt |
| Quan hệ | Primary Key, Foreign Key | Embedding hoặc Reference |
| JOIN | Hỗ trợ mạnh | Tùy hệ quản trị |
| Mở rộng | Vertical và Horizontal Scaling | Thường hướng đến Horizontal Scaling |
| Giao dịch | Hỗ trợ ACID | Tùy hệ quản trị và cấu hình |
| Truy vấn | SQL | API hoặc ngôn ngữ truy vấn riêng |

## 4. Vertical Scaling

Mở rộng theo chiều dọc bằng cách tăng tài nguyên
cho máy chủ hiện tại.

Ví dụ:

- Tăng CPU.
- Tăng RAM.
- Tăng dung lượng ổ cứng.

## 5. Horizontal Scaling

Mở rộng theo chiều ngang bằng cách bổ sung máy chủ
và phân phối dữ liệu hoặc tải xử lý.

Sharding là một phương pháp phân chia dữ liệu
giữa nhiều máy chủ.

## 6. Khi nào sử dụng SQL

- Hệ thống quản lý đơn hàng.
- Hệ thống kế toán.
- Dữ liệu có nhiều quan hệ.
- Nghiệp vụ yêu cầu tính nhất quán cao.

## 7. Khi nào sử dụng NoSQL

- Mạng xã hội.
- Lưu trữ tài liệu.
- Cache dữ liệu.
- Dữ liệu có cấu trúc linh hoạt.
- Hệ thống cần mở rộng phân tán.

## 8. Kết luận

SQL và NoSQL có ưu điểm riêng.

Việc lựa chọn phụ thuộc vào cấu trúc dữ liệu,
yêu cầu nghiệp vụ, tính nhất quán và khả năng
mở rộng của hệ thống.
