# So sánh RabbitMQ và Apache Kafka

## 1. RabbitMQ

RabbitMQ là Message Broker hỗ trợ truyền tải,
định tuyến và phân phối Message giữa các ứng dụng.

### Đặc điểm

- Hỗ trợ giao thức AMQP.
- Hỗ trợ nhiều loại Exchange.
- Hỗ trợ Acknowledgement.
- Hỗ trợ lưu trữ Message bền vững.
- Hỗ trợ Dead Letter Queue thông qua cấu hình.

### Ứng dụng

- Xử lý đơn hàng.
- Gửi email.
- Background Job.
- Hệ thống thông báo.
- Phân phối tác vụ giữa các Worker.

## 2. Apache Kafka

Apache Kafka là nền tảng xử lý luồng sự kiện phân tán.

Dữ liệu được lưu trong các Topic và Partition
theo cơ chế nhật ký sự kiện.

### Đặc điểm

- Khả năng xử lý dữ liệu lớn.
- Hỗ trợ lưu trữ sự kiện theo thời gian.
- Consumer quản lý vị trí đọc thông qua Offset.
- Hỗ trợ đọc lại sự kiện trong thời gian lưu trữ.
- Có khả năng mở rộng theo chiều ngang.

### Ứng dụng

- Event Streaming.
- Log Aggregation.
- Event Sourcing.
- Phân tích dữ liệu thời gian thực.
- Hệ thống xử lý Big Data.

## 3. Bảng so sánh

| Tiêu chí | RabbitMQ | Apache Kafka |
|---|---|---|
| Kiến trúc chính | Message Broker | Event Streaming |
| Thành phần | Exchange, Queue | Topic, Partition |
| Định tuyến | Linh hoạt | Theo Topic và Partition |
| Quản lý tiêu thụ | ACK | Offset |
| Đọc lại dữ liệu | Hạn chế sau ACK với Queue thường | Hỗ trợ trong thời gian lưu trữ |
| Mục đích | Background Job, Messaging | Event Streaming, Big Data |

## 4. Lựa chọn công nghệ

RabbitMQ phù hợp với bài toán xử lý đơn hàng
bất đồng bộ trong phạm vi bài thực hành.

Apache Kafka phù hợp khi hệ thống cần lưu trữ,
phân phối và xử lý luồng sự kiện quy mô lớn.

Việc lựa chọn phụ thuộc vào yêu cầu nghiệp vụ,
khối lượng dữ liệu và kiến trúc hệ thống.
