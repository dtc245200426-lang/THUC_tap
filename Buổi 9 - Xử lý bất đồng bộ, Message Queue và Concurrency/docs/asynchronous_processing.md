# Xử lý bất đồng bộ (Asynchronous Processing)

## 1. Xử lý đồng bộ (Synchronous)

Xử lý đồng bộ là cơ chế trong đó bên gọi phải chờ
tác vụ hoàn thành trước khi nhận được kết quả và
tiếp tục thực hiện công việc phụ thuộc vào kết quả đó.

### Ưu điểm

- Dễ triển khai và kiểm soát luồng xử lý.
- Dễ theo dõi kết quả và xử lý lỗi.
- Phù hợp với các tác vụ cần phản hồi ngay.

### Nhược điểm

- Tăng thời gian chờ của Client.
- Có thể gây tắc nghẽn khi xử lý tác vụ kéo dài.
- Khả năng mở rộng bị hạn chế trong một số trường hợp.

## 2. Xử lý bất đồng bộ (Asynchronous)

Xử lý bất đồng bộ cho phép chương trình tiếp tục
thực hiện công việc khác trong khi chờ tác vụ hoàn thành.

Đối với Background Job, Server có thể đưa tác vụ
vào hàng đợi và phản hồi ngay cho Client.

Worker sẽ tiếp nhận và xử lý tác vụ sau đó.

## 3. So sánh

| Tiêu chí | Synchronous | Background Job |
|---|---|---|
| Phản hồi | Sau khi tác vụ hoàn thành | Sau khi tiếp nhận tác vụ |
| Thời gian chờ | Phụ thuộc thời gian xử lý | Thường ngắn hơn |
| Độ phức tạp | Thấp | Cao hơn |
| Xử lý lỗi | Trực tiếp | Retry, DLQ, Monitoring |
| Khả năng mở rộng | Phụ thuộc kiến trúc | Có thể mở rộng Worker |

## 4. Các trường hợp sử dụng

- Gửi email xác nhận đăng ký.
- Gửi hóa đơn điện tử.
- Xử lý hình ảnh và video.
- Xuất báo cáo Excel hoặc PDF.
- Đồng bộ dữ liệu giữa các hệ thống.
- Xử lý đơn hàng.
- Tính toán thống kê định kỳ.

## 5. HTTP 202 Accepted

HTTP 202 Accepted cho biết Server đã chấp nhận
yêu cầu để xử lý nhưng chưa hoàn thành tác vụ.

Ví dụ:

POST /orders

Response: 202 Accepted

{
    "orderId": "ORD-001",
    "status": "PENDING"
}

Client có thể truy vấn trạng thái đơn hàng thông qua API:

GET /orders/ORD-001

## 6. Lưu ý trong Node.js

Async/Await giúp xử lý Promise thuận tiện hơn.

Tuy nhiên, Async/Await không tự động tạo Background Job,
không tạo luồng xử lý riêng và không đảm bảo tác vụ
được lưu lại khi ứng dụng gặp sự cố.

Message Queue giúp tách tác vụ khỏi vòng đời HTTP Request
và cho phép Worker xử lý độc lập.

## 7. Kết luận

Xử lý bất đồng bộ giúp cải thiện thời gian phản hồi,
tăng khả năng mở rộng và hỗ trợ xử lý các tác vụ
tốn nhiều thời gian trong hệ thống Backend.
