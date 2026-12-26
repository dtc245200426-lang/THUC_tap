# Buổi 6 - Coding Convention, Clean Code (SOLID) và Design Patterns

## 1. Mục tiêu

- Nắm vững các quy tắc viết mã nguồn.
- Nhận diện và khắc phục Code Smells.
- Hiểu và áp dụng 5 nguyên lý SOLID.
- Áp dụng các Design Patterns phổ biến trong Backend.
- Thực hành Refactor và Dependency Injection.
- Kiểm thử các chức năng đã triển khai.

## 2. Công nghệ sử dụng

- TypeScript
- Node.js
- npm
- Node.js Test Runner
- Visual Studio Code
- Git và GitHub

## 3. Nội dung lý thuyết

- [Coding Convention](docs/coding_convention.md)
- [Clean Code](docs/clean_code.md)
- [Clean Architecture](docs/clean_architecture.md)
- [Nguyên lý SOLID](docs/solid_principles.md)
- [Phân tích vi phạm SOLID](docs/solid_analysis.md)
- [Design Patterns](docs/design_patterns.md)

## 4. Clean Architecture

![Clean Architecture](docs/clean_architecture.png)

## 5. Cấu trúc thư mục

```text
.
├── docs/
├── src/
│   ├── solid/
│   ├── order-processing/
│   ├── singleton/
│   ├── factory/
│   ├── strategy/
│   ├── builder/
│   └── main.ts
├── tests/
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## 6. Bài 1 - Refactor OrderProcessor

### Phân tích

Mã nguồn ban đầu vi phạm SRP, DIP và hạn chế khả năng
mở rộng theo OCP.

### Thiết kế sau khi Refactor

- OrderValidator: kiểm tra dữ liệu đơn hàng.
- OrderCalculator: tính tổng giá trị đơn hàng.
- IOrderRepository: interface lưu trữ đơn hàng.
- IEmailService: interface gửi thông báo.
- OrderProcessor: điều phối quá trình xử lý đơn hàng.

Các dependency được truyền thông qua constructor.

MySQL và SMTP được mô phỏng để minh họa thiết kế.
InMemoryOrderRepository được sử dụng để kiểm thử.

Mã nguồn: [Order Processing](src/order-processing)

## 7. Bài 2 - Strategy Pattern

Áp dụng Strategy Pattern để tính phí vận chuyển cho
nhiều đơn vị khác nhau.

Các đơn vị vận chuyển:

- Giao Hàng Nhanh (GHN).
- Viettel Post (VTP).
- GrabExpress.
- J&T Express.

Mỗi đơn vị triển khai interface IShippingStrategy.

ShippingFeeCalculator cho phép thay đổi Strategy
trong quá trình chạy chương trình.

Khi bổ sung J&T Express, không cần sửa mã nguồn
của ShippingFeeCalculator.

### Kết quả tính phí minh họa

Khoảng cách: 10 km.

Trọng lượng: 2 kg.

| Đơn vị | Phí vận chuyển (VND) |
|---|---:|
| GHN | 45000 |
| Viettel Post | 44000 |
| GrabExpress | 53000 |
| J&T Express | 44000 |

Các mức phí được giả định phục vụ bài thực hành.

Mã nguồn: [Strategy Pattern](src/strategy)

## 8. Các Design Patterns khác

| Pattern | Nội dung thực hành |
|---|---|
| Singleton | Quản lý cấu hình ứng dụng |
| Factory | Khởi tạo phương thức thanh toán MoMo và PayPal |
| Builder | Xây dựng hồ sơ người dùng |

## 9. Hướng dẫn cài đặt và chạy

Cài đặt thư viện:

```bash
npm ci
```

Biên dịch mã nguồn:

```bash
npm run build
```

Chạy toàn bộ chương trình:

```bash
npm start
```

Chạy riêng Bài 1:

```bash
npx tsx src/order-processing/demo.ts
```

Chạy riêng Bài 2:

```bash
npx tsx src/strategy/demo.ts
```

## 10. Unit Test

Chạy kiểm thử:

```bash
npm test
```

| Nội dung kiểm thử | Số lượng test case |
|---|---:|
| OrderProcessor | 6 |
| Strategy Pattern | 7 |
| Singleton Pattern | 3 |
| Factory Pattern | 4 |
| Builder Pattern | 5 |
| Tổng cộng | 25 |

## 11. Kết luận

SOLID giúp phân chia trách nhiệm rõ ràng, giảm sự phụ thuộc
và nâng cao khả năng bảo trì mã nguồn.

Design Patterns hỗ trợ giải quyết các vấn đề thiết kế
thường gặp và giúp hệ thống dễ dàng mở rộng.

Việc kết hợp Clean Code, SOLID và Design Patterns
giúp nâng cao chất lượng mã nguồn trong phát triển Backend.