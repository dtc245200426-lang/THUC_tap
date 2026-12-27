# Docker Compose

## 1. Khái niệm

Docker Compose giúp định nghĩa và quản lý
ứng dụng gồm nhiều Container trong một file YAML.

## 2. Các dịch vụ

- App: Backend API.
- PostgreSQL: Lưu trữ dữ liệu nghiệp vụ.
- Redis: Cache dữ liệu.
- RabbitMQ: Xử lý Message Queue.
- Mailpit: Kiểm thử email qua SMTP.

## 3. Docker Network

Các dịch vụ sử dụng chung Bridge Network
có tên task-network.

Backend kết nối đến các dịch vụ bằng DNS Service Name:

- db
- redis
- rabbitmq
- mailpit

Không cần sử dụng địa chỉ IP Container cố định.

## 4. Docker Volume

- postgres-data: Lưu dữ liệu PostgreSQL.
- redis-data: Lưu dữ liệu Redis.
- rabbitmq-data: Lưu dữ liệu RabbitMQ.

Named Volume giúp giữ dữ liệu khi Container
được tạo lại.

## 5. Environment Variables

Thông tin cấu hình và mật khẩu được đọc
từ file .env.

Không lưu mật khẩu trực tiếp trong
docker-compose.yml hoặc Dockerfile.

## 6. Healthcheck

Healthcheck kiểm tra trạng thái của dịch vụ.

Depends_on kết hợp service_healthy giúp
Backend chờ các dịch vụ phụ thuộc sẵn sàng
trong quá trình khởi động.

## 7. Các lệnh vận hành

Khởi động:

    docker compose up -d --build

Kiểm tra:

    docker compose ps

Xem nhật ký:

    docker compose logs --tail 50

Dừng hệ thống:

    docker compose stop

Xóa Container và Network, giữ Named Volume:

    docker compose down

Không sử dụng docker compose down -v
nếu cần giữ lại dữ liệu.

## 8. Kết luận

Docker Compose giúp triển khai và vận hành
môi trường Backend nhiều dịch vụ một cách
nhất quán và thuận tiện.
