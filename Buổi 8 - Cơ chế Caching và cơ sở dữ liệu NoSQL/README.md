# Buổi 8 - Cơ chế Caching và cơ sở dữ liệu NoSQL

## 1. Mục tiêu

- Hiểu cơ chế Caching, Cache Hit và Cache Miss.
- Áp dụng các chiến lược Caching phổ biến.
- Xử lý Cache Penetration, Stampede và Avalanche.
- Sử dụng các cấu trúc dữ liệu Redis.
- Hiểu sự khác nhau giữa SQL và NoSQL.
- Nắm vững định lý CAP.
- Thiết kế Document Schema trong MongoDB.
- Quản lý phiên bản Database bằng Migration.

## 2. Công nghệ sử dụng

- TypeScript
- Node.js
- PostgreSQL
- Redis
- MongoDB
- Docker
- Node.js Test Runner
- Git và GitHub

## 3. Nội dung lý thuyết

- [Caching](docs/caching.md)
- [Caching Strategies](docs/caching_strategies.md)
- [Cache Problems](docs/cache_problems.md)
- [Redis](docs/redis.md)
- [SQL và NoSQL](docs/sql_vs_nosql.md)
- [CAP Theorem](docs/cap_theorem.md)
- [MongoDB](docs/mongodb.md)
- [Database Migration](docs/database_migration.md)

## 4. Bài 1 - Triển khai Cache-Aside

Xây dựng hàm getProductDetails(productId)
kết nối Redis và PostgreSQL.

### Quy trình xử lý

1. Kiểm tra tính hợp lệ của Product ID.
2. Kiểm tra dữ liệu trong Redis.
3. Nếu Cache Hit, trả về dữ liệu.
4. Nếu Cache Miss, truy vấn PostgreSQL.
5. Lưu kết quả vào Redis.
6. Trả dữ liệu về Client.

### Cấu hình Cache

| Dữ liệu | Cache Key | TTL |
|---|---|---:|
| Sản phẩm tồn tại | product:{id} | 3600 giây |
| Sản phẩm không tồn tại | product:{id} | 60 giây |

### Giải pháp xử lý sự cố

- Null Caching: hạn chế Cache Penetration.
- Single Flight: hạn chế Cache Stampede.
- TTL Jitter: phân tán thời điểm hết hạn Cache.
- Distributed Lock: phối hợp nhiều instance ứng dụng.

Single Flight được triển khai trong phạm vi
một tiến trình Node.js. TTL Jitter và Distributed Lock
được trình bày dưới dạng giải pháp thiết kế.

Chi tiết: [Cache-Aside Practice](docs/cache_aside_practice.md)

## 5. Redis Data Structures

| Kiểu dữ liệu | Ứng dụng |
|---|---|
| String | Cache thông tin sản phẩm |
| Hash | Thông tin người dùng |
| List | Hàng đợi công việc |
| Set | Danh sách người dùng đã thích |
| Sorted Set | Bảng xếp hạng |

## 6. Bài 2 - MongoDB Document Schema

Thiết kế Document lưu trữ bài đăng mạng xã hội
bao gồm các trường:

- id
- title
- content
- author_id
- created_at
- tags
- likes
- comments

Danh sách comments chứa tối đa 50 bình luận mới nhất.

Sử dụng các toán tử push, each, sort và slice
để cập nhật và giới hạn số lượng bình luận.

### Ưu điểm của Embedding

- Giảm số lượng truy vấn và nhu cầu JOIN.
- Tăng tính trực quan và hiệu quả đọc dữ liệu liên quan.

### Nhược điểm của Embedding

- Giới hạn kích thước Document.
- Khó quản lý dữ liệu lồng nhau khi số lượng tăng lớn.

Chi tiết:

- [JSON Document](mongodb/post.json)
- [MongoDB Demo](mongodb/demo.js)
- [Embedding Analysis](docs/embedding_analysis.md)

## 7. Định lý CAP

| Thuộc tính | Ý nghĩa |
|---|---|
| Consistency | Tính nhất quán |
| Availability | Tính sẵn sàng |
| Partition Tolerance | Khả năng chịu lỗi phân vùng mạng |

Khi xảy ra phân vùng mạng, hệ thống phân tán
phải đánh đổi giữa Consistency và Availability.

## 8. Database Migration

| Phiên bản | Chức năng |
|---|---|
| V1 | Tạo bảng products |
| V2 | Thêm 5 sản phẩm mẫu |
| V3 | Thêm cột category |

Migration Runner kiểm tra bảng schema_migrations
để xác định các phiên bản chưa được áp dụng.

Các phiên bản đã thực hiện sẽ được bỏ qua.

## 9. Cấu trúc thư mục

```text
.
├── docs/
├── src/
│   ├── cache/
│   ├── database/
│   ├── products/
│   └── main.ts
├── tests/
│   └── cache-aside.test.ts
├── migrations/
├── mongodb/
├── redis/
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## 10. Hướng dẫn cài đặt

Cài đặt thư viện:

```bash
npm ci
```

Khởi động Redis và MongoDB lần đầu:

```bash
docker run -d --name buoi8-redis -p 127.0.0.1:6380:6379 redis:7-alpine

docker run -d --name buoi8-mongodb -p 127.0.0.1:27018:27017 mongo:7
```

Nếu Container đã được tạo thì sử dụng:

```bash
docker start buoi8-redis buoi8-mongodb
```

Các Container phục vụ thực hành trên máy cá nhân,
không sử dụng cấu hình này trong Production.

Tạo Database PostgreSQL có tên buoi8_cache_db.

Thiết lập biến môi trường trong PowerShell:

```powershell
$env:PGHOST = "localhost"
$env:PGPORT = "5432"
$env:PGUSER = "postgres"
$env:PGDATABASE = "buoi8_cache_db"
$env:PGPASSWORD = Read-Host "Nhap mat khau PostgreSQL" -MaskInput
```

Chạy Migration:

```bash
npm run migrate
```

Biên dịch:

```bash
npm run build
```

Chạy Cache-Aside:

```bash
npm start
```

Thực hành MongoDB:

```bash
docker cp mongodb/post.json buoi8-mongodb:/tmp/post.json
docker cp mongodb/demo.js buoi8-mongodb:/tmp/demo.js
docker exec buoi8-mongodb mongosh --quiet --file /tmp/demo.js
```

## 11. Unit Test

```bash
npm test
```

| ID | Nội dung kiểm thử |
|---|---|
| TC01 | Cache Miss |
| TC02 | Cache Hit |
| TC03 | Cache Penetration |
| TC04 | Null Cache hết hạn |
| TC05 | Product Cache hết hạn |
| TC06 | Product ID không hợp lệ |
| TC07 | Single Flight |
| TC08 | Cache Invalidation |
| TC09 | Giá sản phẩm không hợp lệ |
| TC10 | Xử lý lỗi Database |

Tổng số Test Case: 10.

Unit Test sử dụng Cache và Repository giả lập
để kiểm chứng logic nghiệp vụ độc lập.

## 12. Kết luận

Caching giúp giảm tải Database và cải thiện
hiệu năng của hệ thống Backend.

Redis hỗ trợ lưu trữ dữ liệu tạm thời,
MongoDB hỗ trợ thiết kế dữ liệu dạng tài liệu.

Database Migration giúp quản lý lịch sử thay đổi
và đồng bộ cấu trúc Database giữa các môi trường.
