# Các sự cố hiệu năng khi sử dụng Cache

## 1. Cache Penetration

### Hiện tượng

Client liên tục truy vấn các Key không tồn tại
trong Cache và Database.

Ví dụ: liên tục truy vấn sản phẩm có ID -9999.

Mỗi request đều Cache Miss và truy vấn Database,
gây tăng tải hệ thống.

### Giải pháp

- Kiểm tra tính hợp lệ của dữ liệu đầu vào.
- Sử dụng Null Caching.
- Đặt TTL ngắn cho dữ liệu không tồn tại.
- Sử dụng Bloom Filter.

Null Caching lưu kết quả không tồn tại vào Cache
để tránh truy vấn Database lặp lại.

Bloom Filter hỗ trợ kiểm tra khả năng tồn tại của Key.
Bloom Filter có thể trả về False Positive.
Bộ lọc cần được cập nhật khi dữ liệu thay đổi.

## 2. Cache Stampede

### Hiện tượng

Một Key được truy cập với tần suất cao bị hết hạn.

Nhiều request đồng thời Cache Miss và cùng truy vấn
Database để lấy lại dữ liệu.

### Giải pháp

- Single Flight: chỉ cho phép một request tải dữ liệu
  trong cùng tiến trình ứng dụng, các request khác chờ.
- Distributed Lock: phối hợp giữa nhiều instance ứng dụng.
- Làm mới Cache trước khi hết hạn nếu phù hợp.

## 3. Cache Avalanche

### Hiện tượng

Nhiều Key trong Cache hết hạn cùng lúc hoặc
Cache Server gặp sự cố.

Một lượng lớn request đồng thời chuyển xuống Database.

### Giải pháp

- Sử dụng TTL Jitter để phân tán thời điểm hết hạn.
- Sử dụng Rate Limiting.
- Triển khai Cache có khả năng dự phòng.
- Giới hạn tải truy vấn Database trong thời gian sự cố.

Ví dụ TTL Jitter:

TTL cơ bản = 36000 giây
TTL thực tế = 36000 + số ngẫu nhiên từ 0 đến 900 giây.

## 4. Distributed Lock

Distributed Lock giúp phối hợp các instance ứng dụng
khi cùng thực hiện cập nhật một Cache Key.

Redis có thể được sử dụng để triển khai cơ chế khóa.

Khóa cần có TTL, định danh chủ sở hữu và cơ chế
giải phóng an toàn để tránh xóa nhầm khóa.

## 5. So sánh các sự cố

| Sự cố | Nguyên nhân | Giải pháp chính |
|---|---|---|
| Penetration | Truy vấn dữ liệu không tồn tại | Null Caching, Bloom Filter |
| Stampede | Nhiều request truy vấn một Key vừa hết hạn | Single Flight, Distributed Lock |
| Avalanche | Nhiều Key hết hạn đồng thời hoặc Cache gặp sự cố | TTL Jitter, dự phòng Cache |

## 6. Kết luận

Cần lựa chọn TTL phù hợp, xử lý dữ liệu không tồn tại
và kiểm soát truy vấn đồng thời để tránh quá tải Database.
