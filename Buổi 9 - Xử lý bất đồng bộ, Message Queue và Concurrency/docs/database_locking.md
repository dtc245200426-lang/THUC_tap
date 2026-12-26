# Database Locking và Concurrency Control

## 1. Mục tiêu

Đảm bảo tính nhất quán dữ liệu khi nhiều giao dịch
cùng truy cập và cập nhật một tài khoản.

## 2. Pessimistic Locking

Khóa bi quan giả định xung đột có thể xảy ra.

Sử dụng Transaction kết hợp SELECT FOR UPDATE
để khóa hàng dữ liệu trước khi cập nhật.

Quy trình:

1. Bắt đầu Transaction.
2. Khóa hàng dữ liệu.
3. Kiểm tra số dư.
4. Cập nhật số dư nếu hợp lệ.
5. COMMIT hoặc ROLLBACK.

Ưu điểm:

- Ngăn chặn Lost Update.
- Đảm bảo tính nhất quán.
- Phù hợp khi xung đột xảy ra thường xuyên.

Nhược điểm:

- Giao dịch khác phải chờ khóa.
- Có nguy cơ Deadlock.
- Có thể giảm hiệu năng khi tải cao.

## 3. Optimistic Locking

Khóa lạc quan sử dụng cột version để phát hiện
dữ liệu đã bị thay đổi trước khi cập nhật.

Ví dụ:

    UPDATE accounts
    SET balance = balance - $1,
        version = version + 1
    WHERE id = $2
      AND version = $3
      AND balance >= $1;

Nếu không có hàng nào được cập nhật,
ứng dụng cần kiểm tra lại dữ liệu hoặc Retry.

Ưu điểm:

- Không khóa hàng ngay từ bước đọc.
- Phù hợp khi tỷ lệ xung đột thấp.
- Hỗ trợ xử lý đồng thời hiệu quả.

Nhược điểm:

- Phải xử lý xung đột và Retry.
- Có thể tăng số lần truy vấn Database.
- Cần quản lý version nhất quán.

## 4. Atomic Update

Thực hiện kiểm tra và cập nhật số dư
trong cùng một câu lệnh SQL.

    UPDATE accounts
    SET balance = balance - $1,
        version = version + 1
    WHERE id = $2
      AND balance >= $1;

Kiểm tra số hàng được cập nhật để xác định
giao dịch thành công hay thất bại.

Phương pháp phù hợp với nghiệp vụ cập nhật
số dư đơn giản trên một hàng dữ liệu.

## 5. So sánh

| Tiêu chí | Pessimistic | Optimistic | Atomic Update |
|---|---|---|---|
| SELECT FOR UPDATE | Có | Không | Không |
| Kiểm tra version | Không bắt buộc | Có | Không bắt buộc |
| Retry do xung đột version | Không | Có | Không |
| Số lần truy vấn | Nhiều | Có thể nhiều | Một |
| Ngăn Lost Update | Có | Có | Có |
| Ngăn rút vượt số dư | Có | Có | Có |

## 6. Lưu ý

Optimistic Locking và Atomic Update vẫn sử dụng
cơ chế khóa nội bộ của PostgreSQL khi ghi dữ liệu.

Với nghiệp vụ liên quan đến nhiều tài khoản,
cần sử dụng Transaction để đảm bảo tính nguyên tử
của toàn bộ nghiệp vụ.

## 7. Kết luận

Cần lựa chọn phương pháp kiểm soát đồng thời
dựa trên mức độ xung đột, độ phức tạp nghiệp vụ
và yêu cầu nhất quán của hệ thống.
