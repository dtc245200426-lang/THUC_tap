# Transaction và Concurrency Control

## 1. ACID

- Atomicity: Giao dịch được thực hiện toàn bộ hoặc bị hủy toàn bộ.
- Consistency: Đảm bảo dữ liệu tuân thủ các ràng buộc.
- Isolation: Kiểm soát sự tương tác giữa các giao dịch đồng thời.
- Durability: Dữ liệu đã COMMIT được lưu trữ bền vững.

## 2. Transaction

Sử dụng bảng accounts để mô phỏng giao dịch chuyển tiền.

- BEGIN: Bắt đầu giao dịch.
- COMMIT: Xác nhận thay đổi.
- ROLLBACK: Hủy thay đổi chưa được xác nhận.

## 3. Transaction Isolation Levels

| Isolation Level | Dirty Read | Non-repeatable Read | Phantom Read |
|---|---|---|---|
| READ UNCOMMITTED | Không | Có thể | Có thể |
| READ COMMITTED | Không | Có thể | Có thể |
| REPEATABLE READ | Không | Không | Không |
| SERIALIZABLE | Không | Không | Không |

Trong PostgreSQL, READ UNCOMMITTED hoạt động giống
READ COMMITTED. REPEATABLE READ ngăn Phantom Read.

SERIALIZABLE đảm bảo kết quả tương đương với việc
thực hiện tuần tự các giao dịch. Khi xảy ra lỗi
serialization, ứng dụng cần thực hiện lại giao dịch.

## 4. Pessimistic Locking

Sử dụng SELECT FOR UPDATE để khóa bản ghi trước
khi cập nhật.

Giao dịch khác muốn cập nhật cùng bản ghi phải
chờ khóa được giải phóng.

Ưu điểm: Kiểm soát xung đột trực tiếp.
Nhược điểm: Có thể gây chờ khóa hoặc deadlock.

## 5. Optimistic Locking

Sử dụng cột version để kiểm tra xung đột.

Khi cập nhật, kiểm tra version hiện tại có khớp
với version đã đọc hay không.

- UPDATE 1: Cập nhật thành công.
- UPDATE 0: Dữ liệu không còn khớp điều kiện,
  cần đọc lại và xử lý xung đột.

Ưu điểm: Không cần giữ khóa từ thời điểm đọc.
Nhược điểm: Có thể phải thực hiện lại thao tác.

## 6. Kết luận

Pessimistic Locking phù hợp khi xung đột thường xuyên.

Optimistic Locking phù hợp khi xung đột ít xảy ra.

Việc lựa chọn Isolation Level và phương pháp Locking
cần cân bằng giữa tính nhất quán và hiệu năng hệ thống.