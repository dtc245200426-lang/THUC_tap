# Bài 1 - Triển khai Cache-Aside

## 1. Mục tiêu

Xây dựng chức năng getProductDetails(productId)
sử dụng Redis và PostgreSQL.

## 2. Quy trình đọc dữ liệu

1. Kiểm tra tính hợp lệ của Product ID.
2. Tạo Cache Key theo định dạng product:{id}.
3. Đọc dữ liệu từ Redis.
4. Nếu Cache Hit, trả về dữ liệu.
5. Nếu Cache Miss, truy vấn PostgreSQL.
6. Lưu kết quả vào Redis và trả về dữ liệu.

## 3. Cấu hình TTL

| Dữ liệu | TTL |
|---|---:|
| Sản phẩm tồn tại | 3600 giây |
| Sản phẩm không tồn tại | 60 giây |

## 4. Cache Penetration

Sử dụng Null Caching kết hợp kiểm tra Product ID.

Kết quả null được lưu dưới dạng chuỗi JSON "null".
TTL ngắn giúp hạn chế truy vấn lặp lại mà không giữ
kết quả không tồn tại quá lâu.

## 5. Cache Stampede

Sử dụng Single Flight để hợp nhất các request
đồng thời truy vấn cùng một Cache Key.

Cơ chế này hoạt động trong một tiến trình Node.js.

## 6. Cache Invalidation

Khi cập nhật sản phẩm:

1. Cập nhật dữ liệu tại PostgreSQL.
2. Xóa Cache Key tương ứng.
3. Request tiếp theo tải lại dữ liệu từ Database.

## 7. Kiểm thử

Sử dụng Node.js Test Runner với 10 test case,
bao gồm Cache Hit, Cache Miss, TTL, Null Caching,
Single Flight, Cache Invalidation và xử lý lỗi.

## 8. Mã nguồn

- src/products/product-service.ts
- src/products/product-repository.ts
- src/cache/redis-cache.ts
- tests/cache-aside.test.ts
