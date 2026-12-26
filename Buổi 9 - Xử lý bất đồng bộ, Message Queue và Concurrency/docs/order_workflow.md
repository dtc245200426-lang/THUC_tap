# Bài tập 1 - Quy trình đặt hàng bất đồng bộ

## 1. Mục tiêu

Thiết kế quy trình đặt hàng sử dụng Message Queue
để giảm thời gian phản hồi API và tách biệt
các nghiệp vụ xử lý nền.

## 2. Quy trình xử lý

1. Client gửi yêu cầu POST /orders.
2. API kiểm tra dữ liệu đơn hàng.
3. API lưu đơn hàng vào Database với trạng thái PENDING.
4. API phát sự kiện OrderCreated đến RabbitMQ Exchange.
5. Exchange phân phối Message đến các Queue tương ứng.
6. Sau khi Broker xác nhận tiếp nhận Message,
   API phản hồi HTTP 202 Accepted kèm Order ID.
7. Inventory Worker nhận Message và cập nhật tồn kho.
8. Email Worker nhận Message, tạo hóa đơn và gửi email.
9. Worker gửi ACK sau khi hoàn thành nghiệp vụ.

## 3. Sequence Diagram
![Order Sequence Diagram](../diagrams/order_sequence.png)

## 4. Sơ đồ kiến trúc
![Message Queue Architecture](../diagrams/message_queue.svg)

## 5. Lợi ích

- Client không phải chờ toàn bộ nghiệp vụ hoàn thành.
- Inventory Service và Email Service hoạt động độc lập.
- Có thể mở rộng số lượng Worker.
- Giảm tải trực tiếp lên API Server.
- Hỗ trợ Retry và xử lý Message lỗi.

## 6. Đảm bảo tính nhất quán

Mỗi Consumer sử dụng một Queue riêng để nhận
sự kiện OrderCreated theo mô hình Publish/Subscribe.

Consumer cần sử dụng Idempotency để tránh xử lý
trùng lặp khi Message được giao lại.

Trong môi trường Production, có thể áp dụng
Transactional Outbox để giảm rủi ro mất sự kiện
giữa thao tác ghi Database và gửi Message.

Email xác nhận hoàn tất đơn hàng cần phụ thuộc
vào kết quả xử lý tồn kho nếu nghiệp vụ yêu cầu.

HTTP 202 Accepted không đồng nghĩa đơn hàng
đã được xử lý hoàn tất.

## 7. Kết luận

Message Queue giúp triển khai quy trình đặt hàng
bất đồng bộ, cải thiện tốc độ phản hồi và giảm
sự phụ thuộc giữa các Service.

## 8. Hình ảnh Sequence Diagram

![Order Sequence Diagram](../diagrams/order_sequence.png)


