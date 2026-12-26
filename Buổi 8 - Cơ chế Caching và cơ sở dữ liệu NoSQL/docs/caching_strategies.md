# Các chiến lược Caching

## 1. Cache-Aside (Lazy Loading)

Ứng dụng trực tiếp quản lý việc truy cập Cache và Database.

### Đọc dữ liệu

1. Kiểm tra dữ liệu trong Cache.
2. Nếu Cache Hit, trả về dữ liệu.
3. Nếu Cache Miss, truy vấn Database.
4. Lưu kết quả vào Cache với TTL phù hợp.
5. Trả dữ liệu về Client.

### Cập nhật dữ liệu

1. Cập nhật dữ liệu trong Database.
2. Sau khi cập nhật thành công, xóa Key tương ứng trong Cache.
3. Request tiếp theo sẽ tải dữ liệu mới từ Database.

Việc vô hiệu hóa Cache giúp hạn chế dữ liệu cũ,
nhưng vẫn cần xử lý các tình huống đồng thời
để đảm bảo tính nhất quán phù hợp.

### Sơ đồ hoạt động

```text
Client
   |
Application
   |
Check Cache
   |
   +--- HIT ----> Return Data
   |
   +--- MISS ---> Query Database
                       |
                   Update Cache
                       |
                   Return Data
```

## 2. Read-Through

Ứng dụng đọc dữ liệu thông qua Cache.

Khi Cache Miss, tầng Cache hoặc thư viện Cache
tự động truy vấn Database và cập nhật Cache.

## 3. Write-Through

Khi ứng dụng ghi dữ liệu vào Cache, tầng Cache
đồng bộ dữ liệu xuống Database trước khi
xác nhận thao tác thành công.

Ưu điểm:

- Tăng tính nhất quán dữ liệu.

Nhược điểm:

- Tăng thời gian xử lý thao tác ghi.

## 4. Write-Behind (Write-Back)

Ứng dụng ghi dữ liệu vào Cache trước.

Dữ liệu được đồng bộ xuống Database bất đồng bộ,
có thể thực hiện theo từng đợt.

Ưu điểm:

- Tăng tốc độ ghi dữ liệu.
- Giảm tải tức thời cho Database.

Nhược điểm:

- Có nguy cơ mất dữ liệu chưa được đồng bộ.
- Khó kiểm soát tính nhất quán.

## 5. So sánh

| Chiến lược | Cơ chế | Hạn chế chính |
|---|---|---|
| Cache-Aside | Ứng dụng quản lý Cache và Database | Cần xử lý Cache Invalidation |
| Read-Through | Tầng Cache tự tải dữ liệu | Phụ thuộc tầng Cache |
| Write-Through | Ghi đồng bộ | Tăng độ trễ ghi |
| Write-Behind | Ghi bất đồng bộ | Nguy cơ mất dữ liệu |

## 6. Lựa chọn chiến lược

Cache-Aside phù hợp với nhiều API đọc dữ liệu
như thông tin sản phẩm, danh mục và bài đăng.
