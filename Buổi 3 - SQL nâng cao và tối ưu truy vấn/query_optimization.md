# Bài 3: Tối ưu hóa truy vấn SQL

## 1. Môi trường kiểm thử

- Hệ quản trị cơ sở dữ liệu: PostgreSQL.
- Database: advanced_sql_db.
- Bảng kiểm thử: orders.
- Tổng số bản ghi: 100.000.
- Số đơn hàng thỏa mãn điều kiện: 1.911.

## 2. Câu 45: Phân tích nguyên nhân truy vấn chậm

Việc sử dụng DATE_FORMAT trong MySQL hoặc TO_CHAR
trong PostgreSQL trực tiếp trên cột order_date
làm hạn chế khả năng sử dụng Index thông thường
trên cột này.

Database có thể phải xử lý nhiều bản ghi để
xác định các đơn hàng thuộc tháng 06/2026.

## 3. Câu 46: Tối ưu câu truy vấn

Sử dụng điều kiện khoảng thời gian thay cho
hàm xử lý ngày tháng.

```sql
SELECT *
FROM orders
WHERE status = 'COMPLETED'
AND order_date >= '2026-06-01'
AND order_date < '2026-07-01';
```

Kết quả kiểm thử:

- Index sử dụng: idx_orders_date.
- Số bản ghi tìm được tại Index: 2.730.
- Planning Time: 0.225 ms.
- Execution Time: 0.878 ms.

## 4. Câu 47: Thiết kế Composite Index

```sql
CREATE INDEX idx_orders_status_date
ON orders(status, order_date);
```

Cột status được đặt trước vì sử dụng điều kiện
so sánh bằng. Cột order_date được đặt sau vì
sử dụng điều kiện khoảng thời gian.

Kết quả kiểm thử:

- Index sử dụng: idx_orders_status_date.
- Phương thức: Bitmap Index Scan.
- Số bản ghi tìm được tại Index: 1.911.
- Planning Time: 0.349 ms.
- Execution Time: 0.543 ms.

## 5. So sánh hiệu năng

| Chỉ tiêu | Index đơn | Composite Index |
|---|---:|---:|
| Số bản ghi tại Index | 2730 | 1911 |
| Planning Time (ms) | 0.225 | 0.349 |
| Execution Time (ms) | 0.878 | 0.543 |

- Giảm thời gian thực thi: 38.15%.
- Hệ số tăng tốc: 1.62 lần.
- Giảm số bản ghi tìm được tại Index: 30%.

## 6. Ưu và nhược điểm của Index

Ưu điểm:

- Tăng tốc độ truy vấn.
- Giảm số lượng bản ghi cần xử lý.
- Hỗ trợ tìm kiếm theo nhiều điều kiện.

Nhược điểm:

- Tốn thêm dung lượng lưu trữ.
- Tăng chi phí INSERT, UPDATE và DELETE.
- Cần lựa chọn thứ tự cột phù hợp.

## 7. Kết luận

Composite Index (status, order_date) phù hợp
với truy vấn lọc đơn hàng theo trạng thái và
khoảng thời gian.

Kết quả thực nghiệm cho thấy thời gian thực thi
giảm từ 0.878 ms xuống 0.543 ms.

Bài kiểm thử sử dụng 100.000 bản ghi thay vì
5 triệu bản ghi như giả định trong đề bài.
Kết quả hiệu năng có thể thay đổi tùy theo
dữ liệu, bộ nhớ đệm và môi trường thực thi.