# Unit Testing và mô hình AAA

## 1. Khái niệm Unit Testing

Unit Testing là phương pháp kiểm thử từng đơn vị
mã nguồn một cách độc lập nhằm xác định chương trình
có hoạt động đúng với yêu cầu hay không.

## 2. Mô hình AAA

### 2.1. Arrange

Chuẩn bị dữ liệu đầu vào, khởi tạo đối tượng,
thiết lập môi trường và các dependency giả lập.

### 2.2. Act

Gọi hàm hoặc phương thức cần kiểm thử
với dữ liệu đã chuẩn bị.

### 2.3. Assert

So sánh kết quả thực tế với kết quả mong đợi.

Kiểm tra giá trị trả về, trạng thái đối tượng,
ngoại lệ và hành vi của các dependency.

## 3. Ví dụ kiểm thử tính giá giảm

```typescript
import { test } from "node:test";
import assert from "node:assert/strict";

function calculateDiscount(
    price: number,
    couponCode: string
): number {
    if (couponCode === "SAVE10") {
        return price * 0.9;
    }

    return price;
}

test("Apply 10 percent discount", () => {
    // Arrange
    const originalPrice = 100;
    const couponCode = "SAVE10";

    // Act
    const finalPrice = calculateDiscount(
        originalPrice,
        couponCode
    );

    // Assert
    assert.equal(finalPrice, 90);
});
```

## 4. Các nguyên tắc viết Unit Test

- Mỗi test case nên tập trung vào một hành vi cụ thể.
- Tên test phải mô tả rõ mục đích kiểm thử.
- Các test case cần hoạt động độc lập.
- Kết quả kiểm thử phải có tính nhất quán.
- Không phụ thuộc vào thứ tự chạy test.
- Kiểm tra cả trường hợp thành công và thất bại.
- Kiểm tra các giá trị biên.
- Bao phủ các nhánh điều kiện quan trọng.

## 5. Các nhóm test case

| Nhóm | Mục đích |
|---|---|
| Positive Test | Kiểm tra dữ liệu hợp lệ |
| Negative Test | Kiểm tra dữ liệu không hợp lệ |
| Boundary Test | Kiểm tra các giá trị biên |
| Exception Test | Kiểm tra ngoại lệ |
| Branch Test | Kiểm tra các nhánh điều kiện |

## 6. Công cụ sử dụng

- TypeScript.
- Node.js Test Runner.
- Node.js Assert.
- Mocking và Stubbing.

## 7. Kết luận

Mô hình AAA giúp tổ chức test case rõ ràng,
dễ đọc, dễ kiểm tra và dễ bảo trì.