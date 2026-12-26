# Logging Convention

## 1. Khái niệm

Logging là quá trình ghi lại các sự kiện xảy ra
trong quá trình hoạt động của ứng dụng.

Logging hỗ trợ giám sát hệ thống, phát hiện lỗi,
phân tích nguyên nhân và xử lý sự cố.

## 2. Các mức độ ghi log

| Log Level | Ý nghĩa | Ví dụ |
|---|---|---|
| TRACE | Thông tin xử lý rất chi tiết | Theo dõi từng bước thực thi |
| DEBUG | Thông tin phục vụ phát triển | Kiểm tra kết quả truy vấn |
| INFO | Sự kiện hoạt động bình thường | Đơn hàng được thanh toán |
| WARN | Bất thường nhưng hệ thống vẫn hoạt động | Timeout và thực hiện retry |
| ERROR | Một chức năng hoặc nghiệp vụ thất bại | Không thể xử lý thanh toán |
| FATAL | Lỗi nghiêm trọng, hệ thống không thể tiếp tục | Không thể khởi động ứng dụng |

CRITICAL có ý nghĩa tương đương FATAL trong
một số hệ thống ghi log.

## 3. Structured Logging

Structured Logging là phương pháp ghi log
theo cấu trúc dữ liệu, thường sử dụng JSON.

Ví dụ:

```json
{
    "timestamp": "2026-12-26T12:00:00.000Z",
    "level": "INFO",
    "event": "payment.completed",
    "requestId": "example-request-id",
    "statusCode": 200
}
```

Ưu điểm:

- Dễ tìm kiếm và phân loại.
- Hỗ trợ lọc theo Log Level.
- Hỗ trợ phân tích và giám sát hệ thống.
- Dễ tích hợp Elasticsearch, Splunk và Grafana Loki.

## 4. Correlation ID

Correlation ID là mã định danh dùng để liên kết
các log thuộc cùng một request hoặc luồng xử lý.

Mỗi request được gán một UUID.

Tất cả log thuộc cùng request sử dụng chung UUID,
giúp truy vết toàn bộ quá trình xử lý.

## 5. Bảo mật thông tin khi ghi log

Không ghi trực tiếp các thông tin nhạy cảm:

- Mật khẩu.
- Số thẻ thanh toán.
- Mã PIN.
- Access Token.
- Refresh Token.
- Authorization Header.
- Thông tin cá nhân không cần thiết.

Chỉ ghi những thông tin cần thiết cho mục đích
giám sát và xử lý sự cố.

## 6. Best Practices

- Sử dụng Log Level phù hợp với mức độ sự kiện.
- Hạn chế TRACE và DEBUG trong Production.
- Sử dụng Structured Logging.
- Gắn Correlation ID cho các log liên quan.
- Không ghi toàn bộ request chứa dữ liệu nhạy cảm.
- Thiết lập cảnh báo cho lỗi nghiêm trọng.
- Kiểm soát quyền truy cập và thời gian lưu trữ log.

## 7. Kết luận

Logging giúp tăng khả năng quan sát hệ thống,
hỗ trợ phát hiện và khắc phục sự cố Backend.