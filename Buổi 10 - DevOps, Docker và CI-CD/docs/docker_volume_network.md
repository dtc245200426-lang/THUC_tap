# Kiểm chứng Docker Volume và Network

## 1. Mục tiêu

Kiểm tra khả năng giao tiếp nội bộ giữa các Container
và khả năng lưu trữ dữ liệu bền vững bằng Named Volume.

## 2. Bridge Network

Các dịch vụ Backend, PostgreSQL, Redis, RabbitMQ
và Mailpit cùng tham gia task-network.

Backend sử dụng tên Service để phân giải địa chỉ
của các Container trong mạng Docker.

## 3. Thực nghiệm Named Volume

- Tạo bảng devops_volume_probe.
- Thêm một bản ghi kiểm tra.
- Tạo lại PostgreSQL Container.
- Truy vấn bản ghi trong Container mới.
- Kiểm tra dữ liệu có được giữ nguyên hay không.

## 4. Kết quả mong đợi

Dữ liệu được giữ nguyên vì PostgreSQL sử dụng
Named Volume postgres-data.

Container có thể được thay thế mà không cần
xóa dữ liệu đã lưu trong Volume.

## 5. Lưu ý vận hành

Không sử dụng docker compose down -v
khi cần giữ lại dữ liệu.

## 6. Kết luận

Docker Network hỗ trợ giao tiếp giữa các dịch vụ.

Docker Volume giúp tách dữ liệu bền vững
khỏi vòng đời của Container.
