# BUỔI 3: SQL NÂNG CAO, TRANSACTION VÀ TỐI ƯU HÓA TRUY VẤN

## 1. Mục tiêu

- Sử dụng Common Table Expression và Recursive CTE.
- Sử dụng Window Functions để phân tích dữ liệu.
- Tìm hiểu Transaction và các tính chất ACID.
- Tìm hiểu Transaction Isolation Levels.
- Thực hành Pessimistic Locking và Optimistic Locking.
- Tối ưu truy vấn bằng Index và EXPLAIN ANALYZE.

## 2. Công cụ sử dụng

- PostgreSQL.
- pgAdmin 4.
- Visual Studio Code.
- Git và GitHub.

## 3. Cấu trúc cơ sở dữ liệu

Database: advanced_sql_db

| Bảng | Chức năng | Số bản ghi mẫu |
|---|---|---:|
| departments | Quản lý phòng ban | 10 |
| employee_sales | Doanh số nhân viên | 21 |
| accounts | Kiểm thử giao dịch | 3 |
| orders | Kiểm thử tối ưu truy vấn | 100000 |

## 4. Cấu trúc thư mục

| File | Nội dung |
|---|---|
| schema.sql | Khởi tạo bảng và Index |
| seed.sql | Khởi tạo dữ liệu mẫu |
| recursive_cte.sql | Truy vấn phân cấp phòng ban |
| window_functions.sql | Xếp hạng và tăng trưởng doanh số |
| transactions.sql | Kiểm thử COMMIT và ROLLBACK |
| transactions.md | Kiến thức Transaction và Locking |
| query_optimization.sql | Kiểm thử tối ưu truy vấn |
| query_optimization.md | Phân tích hiệu năng |
| README.md | Tổng quan bài thực hành |

## 5. Hướng dẫn thực thi

1. Tạo database advanced_sql_db.
2. Kết nối đến database.
3. Chạy schema.sql.
4. Chạy seed.sql.
5. Chạy recursive_cte.sql.
6. Chạy window_functions.sql.
7. Chạy transactions.sql.
8. Chạy query_optimization.sql.

Chỉ chạy schema.sql và seed.sql một lần trên database mới.

Các bài kiểm thử giao dịch đồng thời cần sử dụng
hai phiên kết nối PostgreSQL độc lập.

## 6. Nội dung bài thực hành

### Bài 1: Recursive CTE

Truy vấn cây phân cấp gồm 10 phòng ban và 4 cấp.
Sử dụng đường dẫn phân cấp để sắp xếp kết quả.

### Bài 2: Window Functions

Sử dụng ROW_NUMBER, RANK và DENSE_RANK để
xếp hạng nhân viên theo doanh số năm 2026.

Sử dụng LAG và PARTITION BY để tính tỷ lệ
tăng trưởng doanh số theo từng nhân viên.

### Transaction và Locking

Sử dụng bảng accounts để mô phỏng giao dịch,
COMMIT, ROLLBACK và các cấp độ cô lập.

Tìm hiểu cơ chế khóa bi quan bằng SELECT FOR UPDATE
và khóa lạc quan bằng cột version.

### Bài 3: Query Optimization

Phân tích ảnh hưởng của hàm xử lý ngày tháng
đến khả năng sử dụng Index.

Viết lại truy vấn bằng điều kiện khoảng thời gian.

Thiết kế Composite Index trên hai cột
status và order_date.

Kết quả thực thi xác nhận PostgreSQL sử dụng
Composite Index và truy vấn trả về 1911 đơn hàng.

## 7. Kết luận

Bài thực hành giúp củng cố kiến thức SQL nâng cao,
quản lý giao dịch, kiểm soát truy cập đồng thời
và phương pháp tối ưu hóa truy vấn PostgreSQL.

Hiệu năng truy vấn phụ thuộc vào dữ liệu,
Index, bộ nhớ đệm và môi trường thực thi.