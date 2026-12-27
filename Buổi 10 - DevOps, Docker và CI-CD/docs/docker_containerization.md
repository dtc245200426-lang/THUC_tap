# Containerization với Docker

## 1. Docker là gì?

Docker là nền tảng đóng gói, phân phối và chạy
ứng dụng trong các Container.

Container chứa ứng dụng cùng thư viện và môi trường
thực thi cần thiết, giúp giảm sự khác biệt giữa
Development, Testing và Production.

## 2. Container và Virtual Machine

| Tiêu chí | Docker Container | Virtual Machine |
|---|---|---|
| Hệ điều hành | Chia sẻ Kernel của môi trường Host | Guest OS riêng |
| Cơ chế | Container Engine | Hypervisor |
| Dung lượng | Thường nhỏ hơn | Thường lớn hơn |
| Khởi động | Thường nhanh hơn | Thường chậm hơn |
| Tài nguyên | Ít overhead hơn | Nhiều overhead hơn |
| Cách ly | Cấp hệ điều hành | Cấp máy ảo |

Trên Windows, Docker Desktop có thể sử dụng
môi trường Linux ảo hóa để chạy Linux Container.

## 3. Dockerfile

Dockerfile là file mô tả các bước xây dựng
Docker Image.

Các chỉ thị phổ biến:

- FROM: Chọn Base Image.
- WORKDIR: Thiết lập thư mục làm việc.
- COPY: Sao chép file vào Image.
- RUN: Thực thi lệnh trong quá trình Build.
- ENV: Khai báo biến môi trường mặc định.
- EXPOSE: Mô tả cổng ứng dụng.
- USER: Thiết lập người dùng thực thi.
- CMD: Lệnh chạy mặc định của Container.

## 4. Docker Image

Image là mẫu chứa mã nguồn, thư viện và
môi trường chạy ứng dụng.

Image được sử dụng để tạo Container.

## 5. Docker Container

Container là một instance đang hoặc đã được
khởi tạo từ Docker Image.

Một Image có thể tạo nhiều Container.

## 6. Docker Volume

Volume giúp lưu dữ liệu độc lập với vòng đời
của Container.

Ví dụ: PostgreSQL lưu dữ liệu trong Named Volume.

Khi Container được tạo lại và sử dụng cùng Volume,
dữ liệu có thể được giữ nguyên.

## 7. Docker Network

Docker Network cho phép các Container giao tiếp
với nhau qua mạng riêng.

Ứng dụng có thể kết nối PostgreSQL bằng tên Service
thay vì sử dụng địa chỉ IP cố định.

Bridge Network giúp tổ chức mạng nội bộ
cho các dịch vụ trong cùng hệ thống.

## 8. Multi-stage Build

Multi-stage Build chia quá trình xây dựng Image
thành nhiều giai đoạn.

- Build Stage: Cài công cụ phát triển và biên dịch.
- Dependencies Stage: Cài thư viện Production.
- Runtime Stage: Chỉ chứa file cần thiết để chạy.

Lợi ích:

- Giảm dung lượng Docker Image.
- Không cần đưa TypeScript Compiler vào Runtime.
- Giảm thành phần không cần thiết.
- Hạn chế bề mặt tấn công.

## 9. Docker Security

- Không chạy ứng dụng bằng root nếu không cần thiết.
- Không lưu Secrets trong Dockerfile.
- Sử dụng .dockerignore.
- Chỉ mở các cổng cần thiết.
- Sử dụng Base Image phù hợp.
- Kiểm tra lỗ hổng của Image và Dependencies.

## 10. Kết luận

Docker giúp chuẩn hóa môi trường chạy ứng dụng
và hỗ trợ tự động hóa quy trình CI/CD.
