# Publish / Subscribe Pattern

## 1. Point-to-Point

Producer gửi Message vào một Queue.

Mỗi Message được giao cho một Consumer để xử lý
trong nhóm các Consumer cạnh tranh.

Nếu có nhiều Consumer cùng lắng nghe một Queue,
các Message có thể được phân phối giữa các Consumer.

## 2. Publish / Subscribe

Producer gửi Message đến một Topic hoặc Exchange.

Nhiều Consumer có thể đăng ký nhận cùng một sự kiện
thông qua các Queue riêng biệt.

Mỗi Consumer thực hiện nghiệp vụ độc lập.

## 3. Ví dụ trong hệ thống đặt hàng

Khi đơn hàng được tạo thành công,
Order Service phát sự kiện OrderCreated.

Các hệ thống tiếp nhận sự kiện:

- Inventory Service: cập nhật số lượng tồn kho.
- Email Service: tạo hóa đơn và gửi email.
- Reporting Service: cập nhật dữ liệu báo cáo.

Các Service không cần gọi trực tiếp lẫn nhau.

## 4. So sánh

| Tiêu chí | Point-to-Point | Publish/Subscribe |
|---|---|---|
| Phân phối Message | Một Consumer mỗi lần giao | Nhiều Subscriber |
| Mô hình | Queue | Topic hoặc Exchange |
| Mục đích | Phân phối công việc | Phân phối sự kiện |
| Ví dụ | Xử lý tác vụ nền | Thông báo tạo đơn hàng |

## 5. Các loại Exchange trong RabbitMQ

- Direct: định tuyến theo Routing Key chính xác.
- Fanout: phân phối đến tất cả Queue được liên kết.
- Topic: định tuyến theo mẫu Routing Key.
- Headers: định tuyến theo thuộc tính Header.

## 6. Lưu ý

Message có thể được giao lại khi xảy ra lỗi.

Consumer cần xử lý Idempotency để tránh cập nhật
dữ liệu hoặc thực hiện nghiệp vụ nhiều lần.

## 7. Kết luận

Publish/Subscribe giúp giảm sự phụ thuộc giữa
các Service và hỗ trợ kiến trúc hướng sự kiện.
