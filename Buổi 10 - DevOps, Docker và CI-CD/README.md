# Advanced Task Management System

## 1. Giới thiệu

Hệ thống Backend RESTful API quản lý dự án,
thành viên và công việc dành cho doanh nghiệp.

Đồ án cuối khóa Backend Development - Buổi 10.

## 2. Công nghệ sử dụng

| Thành phần | Công nghệ |
|---|---|
| Runtime | Node.js 24 |
| Language | TypeScript |
| Framework | Express.js |
| Database | PostgreSQL |
| Caching | Redis |
| Message Queue | RabbitMQ |
| Authentication | JWT |
| Password Hashing | bcrypt |
| Validation | Zod |
| Documentation | Swagger / OpenAPI |
| Testing | Node Test Runner, c8 |
| Containerization | Docker, Docker Compose |
| Reverse Proxy | Nginx |
| Email Testing | Mailpit |
| CI/CD | GitHub Actions |
| Container Registry | GHCR |

## 3. Chức năng chính

- Đăng ký, đăng nhập và đăng xuất.
- JWT Access Token và Refresh Token.
- Quản lý dự án và thành viên.
- Phân quyền OWNER và MEMBER.
- Quản lý công việc.
- Giao công việc cho thành viên.
- Cập nhật trạng thái TODO, IN_PROGRESS, DONE.
- Tìm kiếm, lọc và phân trang công việc.
- Activity Log.
- Email Notification bất đồng bộ.
- Redis Cache-Aside.
- Optimistic Locking.
- Transactional Outbox.
- Reverse Proxy, HTTPS và Load Balancing.

## 4. Kiến trúc hệ thống

![System Architecture](diagrams/system_architecture.svg)

Ứng dụng được tổ chức theo Layered Architecture:

- Routes
- Controllers
- Services
- Repositories
- Database

## 5. Yêu cầu môi trường

- Node.js 24.
- npm.
- Docker Desktop hoặc Docker Engine.
- Docker Compose.
- Git.

## 6. Cài đặt

Thực hiện tại thư mục Buổi 10.

```powershell
npm ci
npm run setup:env
```

Tạo chứng chỉ TLS phục vụ môi trường local.

```powershell
& ./scripts/generate-local-tls.ps1
```

Khởi động các dịch vụ hạ tầng:

```powershell
docker compose up -d --wait db redis rabbitmq mailpit
```

Build Docker Image:

```powershell
docker compose build app
```

Thực hiện Database Migration:

```powershell
docker compose run --rm --no-deps app npm run migrate:prod
```

Khởi động toàn bộ hệ thống:

```powershell
docker compose up -d --no-build --wait
```

## 7. Địa chỉ dịch vụ

| Dịch vụ | Địa chỉ |
|---|---|
| REST API | http://localhost:3008 |
| Swagger UI | http://localhost:3008/docs/ |
| Health Check | http://localhost:3008/health |
| Nginx HTTP | http://localhost:8088 |
| Nginx HTTPS | https://localhost:8448 |
| RabbitMQ Management | http://localhost:15678 |
| Mailpit | http://localhost:8028 |

Chứng chỉ TLS local là chứng chỉ tự ký.

## 8. API Documentation

OpenAPI và Swagger UI cung cấp tài liệu
cho các nhóm API:

- System.
- Authentication.
- Projects.
- Project Members.
- Tasks.
- Activity Logs.

Postman Collection và Environment được cung cấp
trong thư mục postman.

## 9. Database

PostgreSQL sử dụng các nhóm bảng:

- users
- refresh_tokens
- projects
- project_members
- tasks
- activity_logs
- notification_outbox
- notification_deliveries

Cơ sở dữ liệu sử dụng khóa chính, khóa ngoại,
ràng buộc dữ liệu, index và migration có phiên bản.

## 10. Testing

```powershell
npm run lint
npm run build
npm test
npm run test:coverage
npm run test:integration
```

Kết quả kiểm thử Service Layer:

| Chỉ số | Kết quả |
|---|---:|
| Statements | 98.70% |
| Branches | 87.08% |
| Functions | 99.40% |
| Lines | 98.70% |

Coverage vượt yêu cầu tối thiểu 80%.

Integration Testing: 2/2 PASS.

Integration Test tạo dữ liệu thử nghiệm riêng.

Báo cáo Coverage được tạo tại:

coverage/index.html

## 11. Bảo mật

- Password Hashing bằng bcrypt.
- JWT Authentication.
- Session Revocation.
- Role-based Authorization.
- CORS Configuration.
- Parameterized SQL Queries.
- Input Validation.
- Centralized Error Handling.
- Security Headers.
- HTTPS.
- Không lưu secret trong Git repository.

## 12. CI/CD

GitHub Actions được cấu hình với ba Job:

1. Quality Check.
2. Publish Docker Image.
3. Deploy Staging Environment.

Pipeline kiểm tra mã nguồn, build, test,
Docker Image và triển khai Staging tạm thời.

Docker Image được gắn tag theo Git Commit SHA
để hỗ trợ quản lý phiên bản và rollback.

## 13. Dừng hệ thống

```powershell
docker compose down
```

Dữ liệu PostgreSQL được lưu trong Docker Volume.
Không xóa Volume nếu cần giữ dữ liệu hiện có.

## 14. Tài liệu kỹ thuật

Xem các tài liệu trong thư mục docs:

- Database Design.
- Database Optimization.
- Layered Architecture.
- Authentication and Authorization.
- JWT Flow.
- SQL Injection Prevention.
- Redis Caching.
- RabbitMQ Notification.
- Docker Containerization.
- Docker Compose.
- Docker Volume and Network.
- Nginx Reverse Proxy.
- CI/CD Pipeline.

