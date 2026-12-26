# Buổi 7 - Kiểm thử phần mềm và quản lý lỗi

## 1. Mục tiêu

- Hiểu mô hình Testing Pyramid.
- Áp dụng Unit Test theo mô hình AAA.
- Sử dụng Mocking và Stubbing.
- Thực hiện Integration Testing.
- Đánh giá Code Coverage.
- Áp dụng Global Exception Handling.
- Sử dụng Structured Logging và Correlation ID.

## 2. Công nghệ sử dụng

- TypeScript
- Node.js
- Node.js Test Runner
- SQLite In-memory Database
- HTTP Server
- Postman
- Visual Studio Code
- Git và GitHub

## 3. Nội dung lý thuyết

- [Testing Pyramid](docs/testing_pyramid.md)
- [Unit Testing và AAA](docs/unit_testing.md)
- [Mocking và Stubbing](docs/mocking_stubbing.md)
- [Code Coverage](docs/code_coverage.md)
- [Integration Testing](docs/integration_testing.md)
- [Exception Handling](docs/exception_handling.md)
- [Logging Convention](docs/logging_convention.md)

## 4. Bài 1 - Unit Test tính phí bảo hiểm

Kiểm thử hàm calculatePremium theo mô hình AAA.

| Test Case | Tuổi | Hút thuốc | Kết quả mong đợi |
|---|---:|---|---|
| TC01 | 17 | Không | Exception |
| TC02 | 18 | Không | 100 |
| TC03 | 50 | Không | 100 |
| TC04 | 51 | Không | 150 |
| TC05 | 50 | Có | 150 |
| TC06 | 51 | Có | 225 |

Chi tiết: [Insurance Test Cases](docs/insurance_test_cases.md)

## 5. Bài 2 - Unit Test kết hợp Mocking

Kiểm thử phương thức completeOrder của OrderService.

- Giả lập OrderRepository.findById.
- Giả lập PaymentGateway.charge.
- Kiểm tra trạng thái PAID.
- Kiểm tra số lần gọi phương thức save.
- Kiểm tra tham số truyền vào.
- Kiểm tra trường hợp thanh toán thất bại.
- Kiểm tra đơn hàng không tồn tại.
- Kiểm tra đơn hàng đã thanh toán.

## 6. Bài 3 - Phân loại Log Levels

| Bước | Nội dung nghiệp vụ | Log Level |
|---|---|---|
| 89 | Nhận yêu cầu rút tiền | INFO |
| 90 | Kiểm tra số dư hợp lệ | DEBUG |
| 91 | Kết nối ngân hàng bị timeout | WARN |
| 92 | Ngân hàng chuyển khoản thành công | INFO |
| 93 | Cập nhật số dư tài khoản | INFO |
| 94 | Gửi email thất bại | WARN |

Tất cả log của cùng một giao dịch sử dụng chung Correlation ID.

Chi tiết: [Withdrawal Log Analysis](docs/withdrawal_log_analysis.md)

## 7. Integration Testing

Sử dụng SQLite In-memory Database để kiểm tra
sự phối hợp giữa OrderService và OrderRepository.

Mỗi test case sử dụng cơ sở dữ liệu kiểm thử riêng.
PaymentGateway được giả lập để không phát sinh
giao dịch thanh toán thật.

## 8. Global Exception Handling

API sử dụng cơ chế xử lý lỗi tập trung.

| HTTP Status | Ý nghĩa |
|---|---|
| 200 | Request thành công |
| 400 | Dữ liệu không hợp lệ |
| 404 | Không tìm thấy tài nguyên |
| 422 | Vi phạm quy tắc nghiệp vụ |
| 500 | Lỗi nội bộ hệ thống |

Thông tin Stacktrace chỉ được ghi tại máy chủ,
không trả về trực tiếp cho client.

## 9. Cấu trúc thư mục

```text
.
├── docs/
├── src/
│   ├── insurance/
│   ├── order/
│   ├── integration/
│   ├── exceptions/
│   ├── logging/
│   └── main.ts
├── tests/
│   ├── unit/
│   └── integration/
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## 10. Hướng dẫn cài đặt và chạy

Cài đặt thư viện:

```bash
npm ci
```

Biên dịch:

```bash
npm run build
```

Chạy API:

```bash
npm start
```

Địa chỉ API:

http://127.0.0.1:3000

### Các API kiểm thử

| Method | Endpoint | HTTP Status mong đợi |
|---|---|---:|
| GET | /api/premium?age=51&isSmoker=true | 200 |
| GET | /api/premium?age=17&isSmoker=false | 422 |
| GET | /api/premium?age=abc&isSmoker=false | 400 |
| GET | /api/unknown | 404 |
| GET | /api/demo-error | 500 |

Endpoint demo-error chỉ phục vụ kiểm thử trên máy cá nhân.

### Chạy chương trình mô phỏng Logging

```bash
npx tsx src/logging/withdrawal-demo.ts
```

## 11. Kiểm thử tự động

```bash
npm test
```

| Nội dung kiểm thử | Số Test Case |
|---|---:|
| Unit Test - calculatePremium | 6 |
| Unit Test - OrderService | 4 |
| Unit Test - Logger | 3 |
| Integration Test - SQLite | 3 |
| Integration Test - API | 8 |
| Tổng cộng | 24 |

## 12. Code Coverage

```bash
npm run coverage
```

Kết quả báo cáo độ bao phủ của các file được kiểm thử:

| Chỉ số | Kết quả |
|---|---:|
| Line Coverage | 100% |
| Branch Coverage | 98.67% |
| Function Coverage | 100% |

Code Coverage cao không đồng nghĩa với việc
phần mềm hoàn toàn không có lỗi.

## 13. Kết luận

Kiểm thử tự động giúp phát hiện lỗi sớm,
nâng cao chất lượng và khả năng bảo trì mã nguồn.

Global Exception Handling giúp chuẩn hóa phản hồi API
và bảo mật thông tin nội bộ.

Structured Logging và Correlation ID hỗ trợ giám sát,
truy vết và khắc phục sự cố hệ thống Backend.
