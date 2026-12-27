# Redis Caching

## 1. Mục tiêu

Tích hợp Redis nhằm giảm tải PostgreSQL,
tăng hiệu năng truy vấn Project và Task.

## 2. Cache-Aside Pattern

Khi Client gửi GET Request:

1. Xác thực JWT.
2. Kiểm tra quyền truy cập trong PostgreSQL.
3. Kiểm tra dữ liệu trong Redis.
4. Nếu Cache HIT, trả dữ liệu Cache.
5. Nếu Cache MISS, truy vấn PostgreSQL.
6. Lưu kết quả vào Redis kèm TTL.
7. Trả kết quả cho Client.

## 3. Cache Key Design

Các nhóm Cache:

- project-list
- project:{projectId}
- tasks:{projectId}

Cache Key được tạo từ Scope, Generation Key
và SHA-256 của thông tin truy vấn.

Danh sách Task có Cache Key riêng theo bộ lọc,
tìm kiếm và phân trang.

## 4. Time To Live

TTL được cấu hình thông qua biến môi trường
CACHE_TTL_SECONDS.

Giá trị mặc định trong môi trường thực hành
là 300 giây.

## 5. Cache Invalidation

Cache được vô hiệu hóa sau khi thao tác ghi
Database hoàn thành thành công.

Các thao tác bao gồm:

- Tạo, sửa, xóa Project.
- Thêm hoặc xóa thành viên.
- Tạo, sửa, xóa Task.
- Thay đổi trạng thái Task.
- Thay đổi người được giao Task.

Generation Key được thay đổi để các Cache Key
thuộc thế hệ cũ không còn được sử dụng.

Các Cache Key cũ tự hết hạn theo TTL.

## 6. Security

JWT và quyền thành viên được kiểm tra
trước khi đọc dữ liệu Cache.

Cache Key được phân biệt theo người dùng
và thông tin quyền truy cập phù hợp.

Không lưu mật khẩu hoặc JWT trong nhóm Cache này.

Redis Password được quản lý qua biến môi trường.

## 7. Fault Tolerance

Khi Redis không hoạt động, ứng dụng có thể
bỏ qua Cache và truy vấn PostgreSQL.

Nếu Cache Invalidation thất bại, dữ liệu cũ
có thể tồn tại đến khi hết TTL.

Hệ thống không đảm bảo tính nhất quán tuyệt đối
giữa PostgreSQL và Redis.

## 8. Kiểm thử

Redis Smoke Test:

- Request 1: CACHE MISS.
- Request 2: CACHE HIT.
- Cache Invalidation.
- Request 3: CACHE MISS.

Kết quả thực tế:
3 request, 2 lần gọi nguồn dữ liệu giả lập.

Project List API:

- 1 CACHE MISS.
- 2 CACHE HIT.

Các kiểm thử bổ sung:

- Project Detail Cache.
- Task List Cache.
- Task Detail Cache.
- Cache Invalidation.
- Redis Fallback.
- Unauthorized Cache Access.
- TTL Verification.

## 9. Kết luận

Cache-Aside giúp giảm truy vấn dữ liệu phức tạp
và cải thiện khả năng phục vụ của Backend API.

Cần kết hợp TTL, Cache Invalidation và kiểm tra
quyền truy cập để đảm bảo an toàn dữ liệu.
