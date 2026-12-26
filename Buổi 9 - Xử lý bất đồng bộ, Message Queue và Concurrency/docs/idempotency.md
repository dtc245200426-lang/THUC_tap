# Idempotency - Tính khả đơn

## 1. Khái niệm

Idempotency là đặc tính của một thao tác mà việc
thực hiện nhiều lần có cùng tác động dự kiến
đến trạng thái hệ thống như thực hiện một lần.

## 2. Idempotency trong HTTP

| HTTP Method | Idempotent |
|---|---|
| GET | Có |
| HEAD | Có |
| PUT | Có |
| DELETE | Có |
| POST | Không mặc định |
| PATCH | Không mặc định |

Idempotency không yêu cầu mọi phản hồi HTTP
phải giống nhau hoàn toàn.

## 3. Bài toán thanh toán

Client gửi yêu cầu thanh toán nhưng bị mất kết nối
trước khi nhận phản hồi.

Client thực hiện Retry.

Nếu Server không kiểm soát yêu cầu trùng lặp,
khách hàng có thể bị trừ tiền nhiều lần.

## 4. Idempotency Key

Client tạo một mã duy nhất, thường sử dụng UUID,
và gửi trong HTTP Header:

    Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000

Khi Retry cùng một nghiệp vụ,
Client phải sử dụng lại Key ban đầu.

## 5. Quy trình xử lý

### Key chưa tồn tại

- Đăng ký Idempotency Key.
- Thiết lập trạng thái PROCESSING.
- Thực hiện nghiệp vụ.
- Lưu kết quả và chuyển sang COMPLETED.

### Key đang xử lý

- Không thực hiện lại nghiệp vụ.
- Trả thông báo yêu cầu đang được xử lý.
- Có thể sử dụng HTTP 409 Conflict.

### Key đã hoàn thành

- Không thực hiện lại nghiệp vụ.
- Trả về kết quả đã lưu trước đó.

### Key trùng nhưng dữ liệu khác

- Từ chối yêu cầu.
- Trả về HTTP 409 Conflict.

## 6. Yêu cầu an toàn dữ liệu

- Idempotency Key phải có ràng buộc duy nhất.
- Kiểm tra và đăng ký Key phải có tính nguyên tử.
- Lưu thông tin yêu cầu để phát hiện việc tái sử dụng
  Key với nội dung khác.
- Với nghiệp vụ nội bộ Database, nên lưu kết quả
  và cập nhật số dư trong cùng Transaction.
- Cần quản lý thời hạn lưu trữ Key phù hợp.
- Trong Production, Key cần được giới hạn theo
  người dùng và loại nghiệp vụ.

## 7. Phân biệt với Concurrency Control

Concurrency Control ngăn các giao dịch khác nhau
gây tranh chấp và làm sai lệch dữ liệu.

Idempotency ngăn cùng một nghiệp vụ bị thực hiện
nhiều lần do Retry hoặc gửi Message trùng lặp.

Hai cơ chế cần được kết hợp để bảo vệ dữ liệu.

## 8. Ứng dụng thực tế

- Thanh toán trực tuyến.
- Tạo đơn hàng.
- Rút tiền.
- Xử lý Message Queue.
- Gửi yêu cầu đến hệ thống bên thứ ba.

## 9. Kết luận

Idempotency Key giúp hạn chế giao dịch trùng lặp,
đảm bảo an toàn dữ liệu khi Client thực hiện Retry.
