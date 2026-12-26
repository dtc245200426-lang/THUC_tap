# Buổi 9 - Xử lý bất đồng bộ, Message Queue và Concurrency

## 1. Mục tiêu

- Phân biệt xử lý đồng bộ và bất đồng bộ.
- Hiểu kiến trúc Message Queue.
- Áp dụng mô hình Publish/Subscribe.
- Phân tích và khắc phục Race Condition.
- Áp dụng Pessimistic và Optimistic Locking.
- Hiểu Deadlock và phương pháp phòng tránh.
- Triển khai Idempotency Key.

## 2. Công nghệ sử dụng

| Công nghệ | Mục đích |
|---|---|
| Node.js | Môi trường thực thi |
| TypeScript | Phát triển ứng dụng |
| PostgreSQL | Lưu trữ và kiểm soát đồng thời |
| RabbitMQ | Message Broker |
| Docker | Triển khai RabbitMQ |
| Mermaid | Thiết kế sơ đồ |
| Node Test Runner | Kiểm thử tự động |

## 3. Tài liệu lý thuyết

- [Asynchronous Processing](docs/asynchronous_processing.md)
- [Message Queue](docs/message_queue.md)
- [Publish/Subscribe](docs/publish_subscribe.md)
- [RabbitMQ và Kafka](docs/rabbitmq_vs_kafka.md)
- [Race Condition](docs/race_condition.md)
- [Database Locking](docs/database_locking.md)
- [Deadlock](docs/deadlock.md)
- [Idempotency](docs/idempotency.md)

## 4. Bài tập 1 - Đặt hàng bất đồng bộ

Quy trình đặt hàng sử dụng RabbitMQ:

1. Client gửi POST /orders.
2. API lưu đơn hàng với trạng thái PENDING.
3. API phát sự kiện OrderCreated.
4. API phản hồi HTTP 202 Accepted kèm Order ID.
5. Inventory Worker xử lý tồn kho.
6. Email Worker tạo hóa đơn và gửi email.
7. Worker gửi ACK sau khi xử lý thành công.

### Sequence Diagram

![Order Sequence Diagram](diagrams/order_sequence.png)

[Mã nguồn Mermaid](diagrams/order_sequence.mmd)

### Sơ đồ kiến trúc

![Message Queue Architecture](diagrams/message_queue.svg)

[Mã nguồn Mermaid](diagrams/message_queue.mmd)

[Báo cáo chi tiết](docs/order_workflow.md)

## 5. Thực hành RabbitMQ

Exchange: order.events

Routing Key: order.created

| Queue | Consumer |
|---|---|
| inventory.orders | Inventory Worker |
| email.orders | Email Worker |

Producer gửi một sự kiện đến Exchange.
RabbitMQ phân phối bản sao của sự kiện
đến hai Queue độc lập.

Consumer gửi Manual ACK sau khi xử lý thành công.

## 6. Bài tập 2 - Race Condition

Số dư ban đầu của tài khoản: 100 USD.

Hai giao dịch đồng thời yêu cầu rút
50 USD và 80 USD.

Khi không kiểm soát đồng thời, cả hai giao dịch
có thể cùng đọc số dư 100 USD và báo thành công.

Kết quả là dữ liệu bị ghi đè và xảy ra Lost Update.

[Mã nguồn sơ đồ Race Condition](diagrams/race_condition.mmd)

## 7. Giải pháp Concurrency Control

| Phương pháp | Cơ chế |
|---|---|
| Pessimistic Locking | Transaction và SELECT FOR UPDATE |
| Optimistic Locking | Kiểm tra cột version |
| Atomic Update | Kiểm tra số dư trong UPDATE |

Kết quả mong đợi:

- Chỉ một giao dịch rút tiền thành công.
- Không cho phép rút vượt số dư.
- Không xảy ra Lost Update.
- Bảo toàn tính nhất quán dữ liệu.

## 8. Deadlock

Thực nghiệm hai giao dịch khóa tài nguyên
theo thứ tự ngược nhau.

PostgreSQL phát hiện Deadlock và trả về
SQLSTATE 40P01 cho một giao dịch.

Giải pháp phòng tránh:

- Thống nhất thứ tự khóa.
- Giữ Transaction ngắn.
- Giới hạn thời gian chờ.
- Retry có kiểm soát.

## 9. Idempotency

Sử dụng Idempotency Key duy nhất để tránh
xử lý cùng một yêu cầu nhiều lần.

Hệ thống lưu kết quả giao dịch trong PostgreSQL
và sử dụng Advisory Lock để kiểm soát yêu cầu
trùng lặp đang được xử lý.

| Trường hợp | Kết quả |
|---|---|
| Key mới | Thực hiện giao dịch |
| Key đang xử lý | 409 Conflict |
| Key đã hoàn thành | Trả lại kết quả đã lưu |
| Key trùng nhưng dữ liệu khác | 409 Conflict |

## 10. Cấu trúc thư mục

    docs/
    diagrams/
    rabbitmq/
    sql/
    src/
        async/
        database/
        message-queue/
        concurrency/
        idempotency/
    tests/
    package.json
    package-lock.json
    tsconfig.json
    README.md

## 11. Hướng dẫn cài đặt

Cài đặt thư viện:

    npm ci

Build chương trình:

    npm run build

Khởi động RabbitMQ:

    docker run -d --name buoi9-rabbitmq -p 127.0.0.1:5673:5672 -p 127.0.0.1:15673:15672 rabbitmq:4-management

Nếu Container đã tồn tại:

    docker start buoi9-rabbitmq

RabbitMQ Management:

http://localhost:15673

Tạo PostgreSQL Database:

    psql -U postgres -h localhost -d postgres -c "CREATE DATABASE buoi9_concurrency_db;"

Khởi tạo dữ liệu:

    psql -U postgres -h localhost -d buoi9_concurrency_db -f sql/init.sql

    psql -U postgres -h localhost -d buoi9_concurrency_db -f sql/idempotency.sql

Thiết lập kết nối trong PowerShell:

    $env:PGHOST = "localhost"
    $env:PGPORT = "5432"
    $env:PGUSER = "postgres"
    $env:PGDATABASE = "buoi9_concurrency_db"
    $env:PGPASSWORD = Read-Host "PostgreSQL password" -MaskInput

## 12. Hướng dẫn chạy chương trình

| Lệnh | Chức năng |
|---|---|
| npm start | Order Producer |
| npm run producer | Order Producer |
| npm run inventory | Inventory Worker |
| npm run email | Email Worker |
| npm run race | Tái hiện Race Condition |
| npm run pessimistic | Pessimistic Locking |
| npm run optimistic | Optimistic Locking |
| npm run atomic | Atomic Update |
| npm run deadlock | Deadlock |
| npm run idempotency | Idempotency |
| npm test | Kiểm thử tự động |

Chạy Producer và các Worker trong
các Terminal riêng biệt.

## 13. Kiểm thử

Bộ kiểm thử gồm 10 Test Case:

| Nội dung | Số lượng |
|---|---:|
| Pessimistic Locking | 1 |
| Optimistic Locking | 1 |
| Atomic Update | 1 |
| Validation | 1 |
| Insufficient Balance | 1 |
| Idempotency | 5 |
| Tổng cộng | 10 |

Chạy kiểm thử bằng lệnh npm test.

Các bài kiểm thử sử dụng tài khoản mẫu
trong Database buoi9_concurrency_db.

## 14. Phạm vi thực hành

RabbitMQ và PostgreSQL được sử dụng thực tế.

Quy trình HTTP 202 Accepted được mô tả
dưới dạng sơ đồ thiết kế.

Nghiệp vụ cập nhật tồn kho, tạo hóa đơn và
gửi email được mô phỏng trong Worker.

Idempotency Service thực hiện giao dịch
rút tiền nội bộ, không kết nối cổng thanh toán thật.

Hệ thống chưa triển khai đầy đủ các cơ chế
Production như Transactional Outbox, DLQ,
Authentication và Distributed Tracing.

## 15. Kết luận

Xử lý bất đồng bộ giúp giảm thời gian phản hồi
và tăng khả năng mở rộng của hệ thống Backend.

Message Queue hỗ trợ phân phối tác vụ
và giảm sự phụ thuộc giữa các Service.

Concurrency Control và Idempotency giúp
bảo vệ tính toàn vẹn dữ liệu khi hệ thống
xử lý nhiều yêu cầu đồng thời.
