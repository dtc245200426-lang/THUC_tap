# Message Queue

## 1. Khái niệm

Message Queue là cơ chế truyền thông điệp giữa
các thành phần trong hệ thống thông qua hàng đợi.

Producer và Consumer có thể hoạt động độc lập
mà không cần gọi trực tiếp lẫn nhau.

## 2. Các thành phần chính

### Producer

Ứng dụng tạo và gửi Message.

Ví dụ: Order Service gửi sự kiện tạo đơn hàng.

### Message Broker

Hệ thống trung gian tiếp nhận, định tuyến và
phân phối Message.

Ví dụ: RabbitMQ.

### Queue

Nơi lưu trữ Message đang chờ Consumer xử lý.

### Consumer

Ứng dụng nhận Message và thực hiện nghiệp vụ.

Ví dụ: Inventory Service và Email Service.

## 3. Kiến trúc

Producer -> Message Broker -> Queue -> Consumer

## 4. Lợi ích

### Decoupling

Giảm sự phụ thuộc trực tiếp giữa các Service.

### Load Leveling

Hàng đợi hấp thụ lượng yêu cầu tăng đột biến
và cho phép Worker xử lý theo năng lực hệ thống.

### Scalability

Có thể tăng số lượng Worker để cải thiện
khả năng xử lý Message.

### Reliability

Message có thể được lưu trữ và xử lý lại
khi xảy ra lỗi, tùy theo cấu hình hệ thống.

## 5. Acknowledgement

ACK xác nhận Message đã được Consumer xử lý.

NACK thông báo Message chưa được xử lý thành công.

Consumer chỉ nên ACK sau khi nghiệp vụ cần thiết
đã hoàn thành thành công.

## 6. Retry

Retry cho phép thực hiện lại tác vụ bị lỗi tạm thời.

Cần giới hạn số lần Retry và sử dụng Backoff
để tránh gây quá tải hệ thống.

## 7. Dead Letter Queue

Dead Letter Queue lưu trữ những Message không thể
xử lý theo chính sách đã cấu hình.

Hỗ trợ phân tích lỗi và xử lý lại khi phù hợp.

## 8. Message Delivery

- At-most-once: Message có thể bị mất nhưng không lặp.
- At-least-once: Message có thể được giao nhiều lần.
- Exactly-once: Yêu cầu cơ chế đảm bảo bổ sung,
  tùy thuộc vào hệ thống và phạm vi xử lý.

Consumer cần có cơ chế Idempotency để tránh
thực hiện nghiệp vụ trùng lặp.

## 9. Kết luận

Message Queue giúp xây dựng hệ thống Backend
theo hướng bất đồng bộ, giảm liên kết giữa các
Service và cải thiện khả năng chịu tải.
