# Clean Code

## 1. Khái niệm

Clean Code là mã nguồn được viết rõ ràng, đơn giản,
dễ hiểu, dễ kiểm thử và dễ bảo trì.

## 2. Các Code Smells thường gặp

### 2.1. Long Method

Một phương thức quá dài và thực hiện nhiều nhiệm vụ.

Cách khắc phục: Chia thành các phương thức nhỏ,
mỗi phương thức thực hiện một nhiệm vụ cụ thể.

### 2.2. Duplicate Code

Các đoạn mã có logic giống nhau xuất hiện ở nhiều vị trí.

Cách khắc phục: Tách logic dùng chung thành phương thức
hoặc lớp riêng để tái sử dụng.

### 2.3. Magic Numbers và Magic Strings

Sử dụng trực tiếp các giá trị mà không giải thích ý nghĩa.

Ví dụ chưa tốt:

```typescript
if (status === 3) {
    console.log("Completed");
}
```

Ví dụ sau khi cải thiện:

```typescript
enum OrderStatus {
    Pending = 1,
    Processing = 2,
    Completed = 3
}

if (status === OrderStatus.Completed) {
    console.log("Completed");
}
```

### 2.4. God Class

Một lớp đảm nhận quá nhiều trách nhiệm trong hệ thống.

Cách khắc phục: Phân chia thành các lớp chuyên biệt,
áp dụng nguyên lý Single Responsibility Principle.

## 3. Các quy tắc Clean Code

### 3.1. KISS - Keep It Simple, Stupid

Ưu tiên giải pháp đơn giản, dễ hiểu và tránh làm phức tạp
mã nguồn khi không cần thiết.

### 3.2. DRY - Don't Repeat Yourself

Không lặp lại cùng một logic ở nhiều nơi.
Đóng gói logic dùng chung để tái sử dụng.

### 3.3. YAGNI - You Aren't Gonna Need It

Không phát triển các chức năng chưa có yêu cầu thực tế.

## 4. Ví dụ Refactor

### Trước khi Refactor

```typescript
function calc(p: number, q: number): number {
    return p * q * 0.9;
}
```

### Sau khi Refactor

```typescript
const DISCOUNT_RATE = 0.1;

function calculateDiscountedPrice(
    price: number,
    quantity: number
): number {
    const subtotal = price * quantity;
    return subtotal * (1 - DISCOUNT_RATE);
}
```

## 5. Clean Architecture

Clean Architecture phân chia hệ thống thành các tầng:

1. Entities: Chứa các đối tượng và quy tắc nghiệp vụ cốt lõi.
2. Use Cases: Xử lý các nghiệp vụ của ứng dụng.
3. Interface Adapters: Chuyển đổi dữ liệu giữa nghiệp vụ
   và các thành phần bên ngoài.
4. Frameworks and Drivers: Database, Web Framework,
   giao diện và các dịch vụ bên ngoài.

Nguyên tắc Dependency Rule quy định rằng sự phụ thuộc
của mã nguồn phải hướng từ tầng bên ngoài vào tầng bên trong.

## 6. Lợi ích

- Mã nguồn dễ đọc và dễ bảo trì.
- Giảm sự phụ thuộc giữa các thành phần.
- Hỗ trợ kiểm thử độc lập.
- Dễ dàng thay đổi và mở rộng chức năng.