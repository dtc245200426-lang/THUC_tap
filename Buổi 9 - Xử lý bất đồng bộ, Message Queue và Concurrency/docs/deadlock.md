# Deadlock - Khóa chết

## 1. Khái niệm

Deadlock xảy ra khi nhiều giao dịch giữ tài nguyên
và đồng thời chờ tài nguyên do giao dịch khác giữ.

Các giao dịch tạo thành vòng chờ lẫn nhau
và không thể tự tiếp tục thực hiện.

## 2. Ví dụ

Giao dịch A khóa Account 1.
Giao dịch B khóa Account 2.

Giao dịch A tiếp tục yêu cầu khóa Account 2.
Giao dịch B tiếp tục yêu cầu khóa Account 1.

Hai giao dịch chờ lẫn nhau và xảy ra Deadlock.

## 3. Điều kiện xảy ra Deadlock

- Mutual Exclusion: Tài nguyên được giữ độc quyền.
- Hold and Wait: Giữ tài nguyên trong khi chờ tài nguyên khác.
- No Preemption: Không tự ý thu hồi tài nguyên.
- Circular Wait: Tồn tại vòng chờ giữa các tiến trình.

## 4. Xử lý trong PostgreSQL

PostgreSQL có cơ chế phát hiện Deadlock.

Khi phát hiện, hệ thống hủy một giao dịch
và trả về SQLSTATE 40P01.

Ứng dụng cần xử lý lỗi, Rollback và Retry
toàn bộ Transaction khi phù hợp.

## 5. Giải pháp phòng tránh

- Khóa tài nguyên theo cùng một thứ tự.
- Giữ Transaction ngắn.
- Không gọi API bên ngoài khi đang giữ khóa.
- Thiết lập thời gian chờ khóa phù hợp.
- Giới hạn số lần Retry.
- Sử dụng Backoff khi Retry.

## 6. Ví dụ thứ tự khóa an toàn

Cả hai giao dịch đều khóa Account 1 trước,
sau đó mới khóa Account 2.

Việc thống nhất thứ tự khóa giúp loại bỏ
vòng chờ trong kịch bản này.

## 7. Kết luận

Pessimistic Locking giúp bảo vệ dữ liệu
nhưng cần quản lý thứ tự khóa và thời gian
Transaction để giảm nguy cơ Deadlock.
