# CI/CD Pipeline

## 1. Continuous Integration

GitHub Actions tự động kiểm tra mã nguồn khi Push
hoặc Pull Request lên nhánh main.

- ESLint.
- TypeScript Build.
- Unit Testing.
- Code Coverage tối thiểu 80%.
- Docker Image Build.
- Database Migration.
- Integration Testing.

## 2. Continuous Delivery

Docker Image được xuất bản lên GitHub Container
Registry sau khi CI thành công.

Image sử dụng hai loại tag:

- latest: Phiên bản CI đã xuất bản.
- sha-commit: Phiên bản tương ứng Git Commit.

## 3. Staging Deployment

Pipeline tự động tải Image từ GHCR và triển khai
trên môi trường Staging tạm thời.

Quy trình gồm:

1. Khởi tạo biến môi trường.
2. Khởi động các dịch vụ hạ tầng.
3. Thực hiện Database Migration.
4. Khởi động Application và Worker.
5. Kiểm tra Health Check và HTTPS.
6. Chạy Integration Test.
7. Dọn dẹp môi trường Staging.

## 4. Rollback Strategy

Có thể triển khai lại Docker Image của Git Commit
ổn định trước đó thông qua tag sha-commit.

Cần kiểm tra tính tương thích của Database
Migration trước khi thực hiện rollback.

Không tự động xóa PostgreSQL Volume khi rollback.

## 5. Production Deployment

Triển khai Production cần máy chủ riêng,
thông tin xác thực Registry và chứng chỉ TLS
được quản lý an toàn.
