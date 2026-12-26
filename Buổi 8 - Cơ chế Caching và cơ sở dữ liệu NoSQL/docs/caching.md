# Cơ chế Caching

## 1. Khái niệm

Caching là kỹ thuật lưu trữ tạm thời dữ liệu thường xuyên
được truy cập nhằm giảm thời gian phản hồi và giảm tải
cho cơ sở dữ liệu.

## 2. Cache Hit

Cache Hit xảy ra khi dữ liệu được tìm thấy trong Cache.

Ứng dụng trả về dữ liệu ngay mà không cần truy vấn Database.

## 3. Cache Miss

Cache Miss xảy ra khi dữ liệu không tồn tại trong Cache.

Ứng dụng truy vấn Database, lấy dữ liệu và lưu vào Cache
để phục vụ các yêu cầu tiếp theo.

## 4. Time To Live (TTL)

TTL là thời gian tồn tại của dữ liệu trong Cache.

Khi hết TTL, dữ liệu sẽ hết hiệu lực và cần được tải lại.

Ví dụ:

- Thông tin sản phẩm: 3600 giây.
- Kết quả tìm kiếm không tồn tại: 60 giây.

## 5. Cache Hit Rate

Cache Hit Rate = Cache Hit / (Cache Hit + Cache Miss) x 100%

Ví dụ: 90 Cache Hit và 10 Cache Miss tương ứng Hit Rate 90%.

## 6. Lợi ích

- Giảm thời gian phản hồi API.
- Giảm số lượng truy vấn Database.
- Tăng khả năng xử lý đồng thời.
- Tối ưu hiệu năng hệ thống.

## 7. Hạn chế

- Dữ liệu Cache có thể không đồng bộ với Database.
- Tiêu tốn dung lượng bộ nhớ.
- Cần có chiến lược hết hạn và vô hiệu hóa Cache.
