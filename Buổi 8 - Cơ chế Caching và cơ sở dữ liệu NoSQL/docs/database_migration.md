# Database Migration

## 1. Khái niệm

Database Migration là quá trình quản lý các thay đổi
cấu trúc và dữ liệu của cơ sở dữ liệu theo phiên bản.

Mỗi thay đổi được lưu thành một file Migration
và được quản lý bằng Git.

## 2. Mục đích

- Đồng bộ cấu trúc Database giữa các môi trường.
- Theo dõi lịch sử thay đổi.
- Hỗ trợ triển khai tự động.
- Hạn chế sai sót khi thực hiện SQL thủ công.
- Hỗ trợ làm việc nhóm.

## 3. Các môi trường phát triển

- Development: môi trường phát triển.
- Staging: môi trường kiểm thử trước triển khai.
- Production: môi trường vận hành thực tế.

Các môi trường cần sử dụng cùng một hệ thống
quản lý phiên bản Migration.

## 4. Công cụ Database Migration

- Flyway.
- Liquibase.
- Prisma Migrate.
- TypeORM Migration.

## 5. Quy tắc đặt tên

| Phiên bản | Tên file | Chức năng |
|---|---|---|
| V1 | V1__create_products.sql | Tạo bảng products |
| V2 | V2__seed_products.sql | Thêm dữ liệu mẫu |
| V3 | V3__add_product_category.sql | Thêm cột category |

## 6. Quy trình thực hiện

1. Tạo file Migration mới.
2. Lưu file Migration vào Git.
3. Kiểm tra Migration trên Development.
4. Kiểm thử trên Staging.
5. Sao lưu và đánh giá rủi ro trước triển khai.
6. Chạy Migration trên Production qua quy trình được phê duyệt.
7. Ghi nhận phiên bản đã thực hiện.

## 7. Bảng schema_migrations

Bảng schema_migrations lưu thông tin các phiên bản
Migration đã được thực thi.

Các trường:

- version: tên phiên bản Migration.
- applied_at: thời gian thực thi.

Khi chạy Migration, chương trình kiểm tra phiên bản.

Nếu phiên bản đã tồn tại thì bỏ qua.
Nếu chưa tồn tại thì thực thi trong Transaction.

## 8. Transaction và Rollback

Nếu Migration thành công, chương trình COMMIT
và ghi nhận phiên bản.

Nếu Migration xảy ra lỗi trong Transaction,
chương trình thực hiện ROLLBACK.

Không phải mọi thao tác Migration ở mọi hệ quản trị
đều hỗ trợ Rollback theo cùng một cách.

## 9. Best Practices

- Không tự ý thay đổi Database Production.
- Không chỉnh sửa Migration đã được áp dụng.
- Tạo phiên bản mới khi cần thay đổi cấu trúc.
- Kiểm thử Migration trước khi triển khai.
- Sao lưu dữ liệu quan trọng.
- Không lưu mật khẩu Database trong mã nguồn.
- Sử dụng công cụ Migration phù hợp cho Production.

## 10. Nội dung thực hành

Xây dựng Migration Runner bằng TypeScript
kết nối PostgreSQL.

Chương trình tự động đọc các file SQL,
kiểm tra phiên bản và thực thi Migration chưa áp dụng.

Migration Runner phục vụ thực hành trên máy cá nhân,
chưa thay thế đầy đủ các công cụ chuyên nghiệp
như Flyway hoặc Liquibase.
