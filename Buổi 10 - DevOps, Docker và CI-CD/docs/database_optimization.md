# Database Performance Optimization

## 1. Mục tiêu

Kiểm tra khả năng tối ưu truy vấn của hệ thống
Task Management với dữ liệu kiểm thử 5000 công việc.

## 2. Phân trang

Sử dụng LIMIT và OFFSET kết hợp ORDER BY.

Index hỗ trợ:

    idx_tasks_project_created

Sử dụng id làm điều kiện sắp xếp bổ sung
để đảm bảo thứ tự ổn định.

## 3. Lọc dữ liệu

Các điều kiện lọc bao gồm:

- Project.
- Task Status.
- Assignee.
- Due Date.

Composite Index được thiết kế theo
các điều kiện truy vấn thường xuyên.

## 4. Tìm kiếm văn bản

Sử dụng ILIKE để tìm kiếm theo tiêu đề
và mô tả công việc.

PostgreSQL pg_trgm kết hợp GIN Index
hỗ trợ tìm kiếm theo chuỗi con.

Các Index:

- idx_tasks_title_search.
- idx_tasks_description_search.

## 5. EXPLAIN ANALYZE

EXPLAIN ANALYZE thực thi truy vấn và cung cấp
thông tin về kế hoạch và thời gian thực hiện.

Kết hợp BUFFERS giúp phân tích việc truy cập
các trang dữ liệu.

## 6. Kết quả thực nghiệm

Kết quả truy vấn được lưu trong explain_result.txt.

Execution Time phụ thuộc vào dữ liệu, tài nguyên
máy tính, Cache và kế hoạch thực thi của PostgreSQL.

## 7. Lưu ý

Index giúp tăng tốc nhiều truy vấn đọc nhưng
làm tăng chi phí lưu trữ và cập nhật dữ liệu.

Không nên tạo Index cho mọi cột nếu không có
nhu cầu truy vấn thực tế.

## 8. Kết luận

Thiết kế Index cần dựa trên các truy vấn nghiệp vụ
và kết quả thực nghiệm EXPLAIN ANALYZE.
