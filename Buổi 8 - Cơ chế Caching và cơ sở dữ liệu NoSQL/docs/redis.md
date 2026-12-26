# Redis

## 1. Khái niệm

Redis (Remote Dictionary Server) là hệ thống lưu trữ
dữ liệu dạng Key-Value, chủ yếu hoạt động trong RAM.

Redis thường được sử dụng làm Cache Server để giảm
thời gian phản hồi và giảm tải cho Database.

Redis cũng hỗ trợ các cơ chế lưu trữ dữ liệu xuống đĩa.

## 2. Các cấu trúc dữ liệu

### 2.1. String

Lưu trữ chuỗi văn bản, số hoặc dữ liệu JSON.

Lệnh: SET, GET, INCR.

Ứng dụng: Cache thông tin sản phẩm.

### 2.2. Hash

Lưu trữ nhiều cặp Field-Value trong cùng một Key.

Lệnh: HSET, HGET, HGETALL.

Ứng dụng: Lưu thông tin người dùng.

### 2.3. List

Danh sách có thứ tự, hỗ trợ thêm hoặc lấy phần tử
ở hai đầu danh sách.

Lệnh: LPUSH, RPUSH, LPOP, LRANGE.

Ứng dụng: Hàng đợi xử lý công việc.

### 2.4. Set

Tập hợp các phần tử không trùng lặp,
không đảm bảo thứ tự.

Lệnh: SADD, SMEMBERS, SISMEMBER.

Ứng dụng: Danh sách người dùng đã thích bài đăng.

### 2.5. Sorted Set

Tập hợp các phần tử không trùng lặp,
được sắp xếp theo điểm số.

Lệnh: ZADD, ZRANGE, ZREVRANGE.

Ứng dụng: Bảng xếp hạng người dùng.

## 3. Các lệnh Redis phổ biến

| Lệnh | Chức năng |
|---|---|
| SET | Ghi giá trị |
| GET | Đọc giá trị |
| DEL | Xóa Key |
| EXISTS | Kiểm tra Key tồn tại |
| EXPIRE | Thiết lập thời gian hết hạn |
| TTL | Kiểm tra thời gian còn lại |
| HSET | Ghi dữ liệu Hash |
| RPUSH | Thêm phần tử vào List |
| SADD | Thêm phần tử vào Set |
| ZADD | Thêm phần tử vào Sorted Set |

## 4. Ứng dụng trong Backend

- Cache dữ liệu sản phẩm.
- Session Storage.
- Rate Limiting.
- Distributed Lock.
- Message Queue đơn giản.
- Leaderboard.

## 5. Ưu điểm và hạn chế

Ưu điểm:

- Tốc độ truy cập nhanh.
- Hỗ trợ nhiều cấu trúc dữ liệu.
- Có thể thiết lập TTL cho Key.
- Giảm tải cho Database.

Hạn chế:

- Phụ thuộc vào dung lượng bộ nhớ.
- Cần chiến lược đồng bộ Cache với Database.
- Có nguy cơ mất dữ liệu tùy cấu hình lưu trữ.
