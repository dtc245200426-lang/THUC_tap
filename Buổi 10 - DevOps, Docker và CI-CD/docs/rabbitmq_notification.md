# RabbitMQ and Asynchronous Notification

## 1. Mục tiêu

Xử lý gửi email thông báo giao việc bất đồng bộ,
giảm thời gian phản hồi REST API.

## 2. Công nghệ sử dụng

- RabbitMQ.
- AMQP.
- PostgreSQL Transactional Outbox.
- Nodemailer.
- SMTP Mailpit.
- Docker Compose.

## 3. Kiến trúc

Client -> REST API -> PostgreSQL Outbox
-> Outbox Publisher -> RabbitMQ
-> Email Worker -> SMTP Mailpit.

## 4. Transactional Outbox

Task và Notification Event được ghi trong cùng
Database Transaction.

Publisher đọc các sự kiện chưa gửi bằng
SELECT FOR UPDATE SKIP LOCKED.

Sau khi RabbitMQ xác nhận Publisher Confirm,
sự kiện được cập nhật published_at.

## 5. Exchange và Queue

Main Exchange: task.events

Routing Key: task.assigned

Main Queue: task.notifications

Retry Queue: task.notifications.retry

Dead Letter Queue: task.notifications.dead

## 6. Acknowledgement

Consumer sử dụng Manual Acknowledgement.

ACK sau khi xử lý thành công hoặc bỏ qua
sự kiện trùng đã được ghi nhận.

NACK đối với Message không hợp lệ hoặc
đã vượt quá số lần thử lại.

## 7. Retry Mechanism

Publisher sử dụng Exponential Backoff.

Consumer sử dụng Retry Queue với TTL 5000 ms.

Số lần thử lại của Consumer tối đa là 3.

Message không thể xử lý được chuyển sang
Dead Letter Queue.

## 8. Idempotency

Bảng notification_deliveries sử dụng event_id
làm khóa chính để ngăn xử lý lại sự kiện
đã được ghi nhận thành công.

Hệ thống sử dụng At-least-once Delivery.

Email vẫn có khả năng bị gửi trùng nếu SMTP
đã nhận email nhưng Transaction chưa COMMIT
và Worker gặp sự cố.

## 9. Docker Deployment

Các Service:

- app
- db
- redis
- rabbitmq
- mailpit
- outbox-publisher
- email-worker

Publisher và Email Worker sử dụng chung
Docker Image với Backend API.

Các Service giao tiếp qua Docker Network.

## 10. Kết quả kiểm thử End-to-End

Task: Docker Email Notification Test

Email Subject: New task assigned

Notification Status: DELIVERED

RabbitMQ Acknowledgement: ACK

Mailpit: Email received successfully.

## 11. Giới hạn

Mailpit là SMTP Server phục vụ kiểm thử,
không phải dịch vụ gửi email Internet.

Các kiểm thử Retry, DLQ và Duplicate Message
cần được đối chiếu riêng với log thực tế.

## 12. Kết luận

Message Queue giúp tách biệt nghiệp vụ quản lý
công việc và nghiệp vụ gửi thông báo.

Transactional Outbox, Publisher Confirm,
Retry và Idempotency giúp tăng độ tin cậy
của hệ thống xử lý bất đồng bộ.

## 13. Sequence Diagram

![Notification Sequence](../diagrams/notification_sequence.svg)
