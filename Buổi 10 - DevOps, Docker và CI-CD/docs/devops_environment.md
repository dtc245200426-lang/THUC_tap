# DevOps và môi trường chạy ứng dụng

## 1. DevOps là gì?

DevOps là sự kết hợp giữa Development và Operations,
nhằm tăng cường phối hợp giữa phát triển phần mềm
và vận hành hệ thống.

## 2. Mục tiêu của DevOps

- Tự động hóa quy trình phát triển và triển khai.
- Rút ngắn thời gian phát hành phần mềm.
- Giảm lỗi trong quá trình tích hợp.
- Nâng cao độ ổn định của hệ thống.
- Cải thiện khả năng giám sát và bảo trì.

## 3. Vòng đời DevOps

Plan -> Code -> Build -> Test -> Release
-> Deploy -> Operate -> Monitor -> Plan

## 4. Environment Variables

Biến môi trường giúp tách biệt cấu hình
khỏi mã nguồn ứng dụng.

Ví dụ:

- PORT: Cổng chạy Backend.
- NODE_ENV: Môi trường thực thi.
- POSTGRES_PASSWORD: Mật khẩu Database.
- JWT_ACCESS_SECRET: Khóa ký Access Token.
- JWT_REFRESH_SECRET: Khóa ký Refresh Token.
- REDIS_PASSWORD: Mật khẩu Redis.
- RABBITMQ_PASSWORD: Mật khẩu Message Broker.

## 5. Phương pháp 12-Factor App

Một nguyên tắc quan trọng của 12-Factor App
là lưu cấu hình trong biến môi trường.

Ứng dụng có thể sử dụng cùng một mã nguồn
trên nhiều môi trường khác nhau:

- Development.
- Testing.
- Staging.
- Production.

Mỗi môi trường có cấu hình riêng.

## 6. Quản lý thông tin nhạy cảm

Không lưu trực tiếp mật khẩu Database,
API Key hoặc JWT Secret trong mã nguồn.

Sử dụng file .env tại môi trường phát triển.

File .env phải được đưa vào .gitignore
và không được đóng gói trong Docker Image.

File .env.example chỉ chứa cấu trúc cấu hình
và các giá trị mẫu không nhạy cảm.

Trong Production, nên sử dụng Secret Manager
hoặc cơ chế quản lý Secrets của nền tảng triển khai.

## 7. Lợi ích

- Tăng tính bảo mật.
- Dễ thay đổi môi trường triển khai.
- Giảm phụ thuộc giữa mã nguồn và cấu hình.
- Hỗ trợ Docker và CI/CD.

## 8. Kết luận

DevOps kết hợp với quản lý cấu hình an toàn
giúp tự động hóa quá trình phát triển,
kiểm thử, triển khai và vận hành ứng dụng.
