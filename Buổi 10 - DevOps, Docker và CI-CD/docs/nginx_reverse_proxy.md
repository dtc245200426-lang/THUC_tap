# Nginx Reverse Proxy and Load Balancing

## 1. Reverse Proxy

Nginx tiếp nhận HTTP và HTTPS Request,
sau đó chuyển tiếp đến Backend API.

## 2. Kiến trúc

Client -> Nginx -> API Instance 1
                -> API Instance 2

Hai API Instance sử dụng cùng PostgreSQL,
Redis và RabbitMQ.

## 3. Load Balancing

Sử dụng thuật toán Round Robin.

Shared Memory Zone hỗ trợ chia sẻ trạng thái
Upstream giữa các Nginx Worker Process.

## 4. SSL/TLS Termination

Nginx tiếp nhận kết nối HTTPS tại cổng 8448.

Sau khi xử lý TLS, Request được chuyển tiếp
bằng HTTP trong Docker Network.

Hỗ trợ TLS 1.2 và TLS 1.3.

## 5. Certificate

Sử dụng Self-Signed Certificate tạo bởi OpenSSL
cho môi trường localhost.

Certificate và Private Key nằm trong nginx/certs.

Thư mục này được Git bỏ qua.

Trong Production cần sử dụng chứng chỉ
được CA tin cậy cấp.

## 6. Fault Tolerance

Nginx có thể chuyển tiếp Request đến API
Instance còn hoạt động khi Instance khác gặp lỗi.

Khi Container được tạo lại và thay đổi địa chỉ IP,
có thể cần khởi động lại Nginx để cập nhật Upstream.

## 7. Kết quả kiểm thử

Reverse Proxy: Swagger hoạt động tại cổng 8088.

HTTPS Health Check: OK.

Load Balancing ban đầu:

- API-1: 17 request.
- API-2: 3 request.
- Tổng cộng: 20 request.

Cả hai API Instance đều nhận Request thực tế.

Shared Memory Zone được bổ sung nhằm cải thiện
việc phân phối tải giữa các Worker.

## 8. Kết luận

Reverse Proxy giúp quản lý việc truy cập Backend.

Load Balancing hỗ trợ phân phối tải và tăng
khả năng phục vụ khi một API Instance gặp lỗi.

SSL/TLS bảo vệ kết nối giữa Client và Nginx.
