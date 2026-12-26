# Clean Architecture

## 1. Sơ đồ kiến trúc

![Clean Architecture](./clean_architecture.png)

## 2. Các tầng kiến trúc

| Tầng | Chức năng |
|---|---|
| Frameworks and Drivers | Database, Web Framework, SMTP |
| Interface Adapters | Controller, Presenter, Repository Adapter |
| Application Business Rules | Xử lý các Use Cases |
| Enterprise Business Rules | Entities và nghiệp vụ cốt lõi |

## 3. Dependency Rule

Các phụ thuộc của mã nguồn phải hướng từ tầng bên ngoài
vào tầng bên trong.

Tầng nghiệp vụ không phụ thuộc trực tiếp vào Database,
Framework hoặc các dịch vụ bên ngoài.

## 4. Lợi ích

- Phân chia trách nhiệm rõ ràng.
- Giảm sự phụ thuộc giữa các tầng.
- Dễ dàng kiểm thử và bảo trì.
- Hỗ trợ mở rộng hệ thống.