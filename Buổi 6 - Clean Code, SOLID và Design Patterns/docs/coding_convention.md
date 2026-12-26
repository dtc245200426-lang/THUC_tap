# Coding Convention

## 1. Khái niệm

Coding Convention là tập hợp các quy tắc viết mã nguồn nhằm
đảm bảo tính nhất quán, dễ đọc, dễ hiểu và dễ bảo trì.

## 2. Quy tắc đặt tên

| Thành phần | Quy tắc | Ví dụ |
|---|---|---|
| Class | PascalCase | OrderService |
| Interface | PascalCase | OrderRepository |
| Method | camelCase, bắt đầu bằng động từ | calculateTotalPrice |
| Variable | camelCase | totalPrice |
| Constant | UPPER_SNAKE_CASE | MAX_RETRY_ATTEMPTS |
| API Endpoint | kebab-case, danh từ số nhiều | /api/v1/user-profiles |

## 3. Ví dụ

### Cách đặt tên chưa tốt

```typescript
class order_service {
    calc(a: number, b: number): number {
        return a * b;
    }
}
```

### Cách đặt tên đúng

```typescript
class OrderService {
    calculateTotalPrice(price: number, quantity: number): number {
        return price * quantity;
    }
}
```

## 4. Quy tắc tổ chức mã nguồn

- Đặt tên file phản ánh đúng chức năng.
- Phân chia mã nguồn thành các thư mục theo trách nhiệm.
- Thống nhất cách thụt lề và định dạng code.
- Không sử dụng tên biến khó hiểu.
- Không viết nhiều chức năng không liên quan trong cùng một lớp.
- Viết chú thích khi cần giải thích nghiệp vụ phức tạp.

## 5. Quy tắc đặt tên API

- GET /api/v1/products
- GET /api/v1/products/1
- POST /api/v1/products
- PUT /api/v1/products/1
- DELETE /api/v1/products/1
- GET /api/v1/user-profiles

## 6. Lợi ích

- Tăng khả năng đọc và hiểu mã nguồn.
- Hỗ trợ làm việc nhóm.
- Giảm lỗi trong quá trình phát triển.
- Dễ dàng kiểm thử, bảo trì và mở rộng hệ thống.