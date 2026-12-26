# Design Patterns phổ biến trong Backend

## 1. Tổng quan

Design Patterns là các giải pháp thiết kế có thể tái sử dụng
để giải quyết những vấn đề thường gặp trong phát triển phần mềm.

Việc áp dụng Design Patterns giúp mã nguồn dễ bảo trì,
giảm sự phụ thuộc và tăng khả năng mở rộng.

## 2. Singleton Pattern

### 2.1. Khái niệm

Singleton đảm bảo một lớp chỉ có một instance dùng chung
trong phạm vi ứng dụng và cung cấp phương thức truy cập instance đó.

### 2.2. Cơ chế hoạt động

- Sử dụng private constructor để hạn chế khởi tạo trực tiếp.
- Sử dụng thuộc tính static để lưu instance.
- Phương thức getInstance() tạo instance nếu chưa tồn tại.
- Các lần gọi tiếp theo trả về instance đã được tạo.

### 2.3. Ứng dụng thực tế

- Quản lý cấu hình ứng dụng.
- Quản lý Database Connection Pool.
- Logging Service.

### 2.4. Thực hành

Xây dựng lớp ConfigurationManager để quản lý cấu hình hệ thống.

Hai biến config1 và config2 cùng tham chiếu đến một instance.
Khi thay đổi cấu hình thông qua config1, config2 cũng nhận
được giá trị mới.

### 2.5. Ưu điểm và hạn chế

Ưu điểm:

- Sử dụng chung tài nguyên.
- Quản lý trạng thái tập trung.
- Hạn chế việc khởi tạo đối tượng không cần thiết.

Hạn chế:

- Trạng thái dùng chung có thể gây khó khăn khi kiểm thử.
- Không tự đảm bảo một instance duy nhất giữa nhiều tiến trình.

Mã nguồn: [Singleton](../src/singleton)

## 3. Factory Pattern

### 3.1. Khái niệm

Factory Pattern đóng gói quá trình khởi tạo đối tượng,
giúp client không cần biết chi tiết về lớp cụ thể được tạo.

### 3.2. Cơ chế hoạt động

- Khai báo interface chung cho các đối tượng.
- Tạo các lớp triển khai interface.
- Factory tiếp nhận tham số và tạo đối tượng phù hợp.
- Client sử dụng đối tượng thông qua interface chung.

### 3.3. Ứng dụng thực tế

- Khởi tạo phương thức thanh toán.
- Khởi tạo các loại thông báo.
- Khởi tạo adapter kết nối cơ sở dữ liệu.

### 3.4. Thực hành

Sử dụng PaymentFactory để lựa chọn phương thức thanh toán.

| Tham số | Đối tượng được tạo |
|---|---|
| MOMO | MomoPayment |
| PAYPAL | PaypalPayment |

Khi phương thức thanh toán không được hỗ trợ,
Factory trả về lỗi thông qua exception.

Ví dụ thực hành sử dụng Simple Factory.

### 3.5. Ưu điểm và hạn chế

Ưu điểm:

- Tập trung logic khởi tạo đối tượng.
- Giảm sự phụ thuộc của client vào lớp cụ thể.

Hạn chế:

- Simple Factory có thể cần sửa logic lựa chọn
  khi bổ sung loại đối tượng mới.

Mã nguồn: [Factory](../src/factory)

## 4. Strategy Pattern

### 4.1. Khái niệm

Strategy Pattern định nghĩa một nhóm thuật toán,
đóng gói từng thuật toán thành các lớp riêng biệt
và cho phép thay đổi thuật toán trong lúc chạy chương trình.

### 4.2. Cơ chế hoạt động

- Khai báo interface IShippingStrategy.
- Mỗi đối tác vận chuyển triển khai một Strategy riêng.
- ShippingFeeCalculator sử dụng Strategy thông qua interface.
- Phương thức setStrategy() thay đổi thuật toán tính phí.

### 4.3. Ứng dụng thực tế

- Tính phí vận chuyển.
- Tính thuế theo từng quốc gia.
- Áp dụng các chương trình giảm giá.
- Lựa chọn thuật toán xử lý nghiệp vụ.

### 4.4. Bài tập tính phí vận chuyển

Công thức tính phí:

Phí vận chuyển = Phí cơ bản
               + Khoảng cách × Đơn giá khoảng cách
               + Trọng lượng × Đơn giá trọng lượng

| Đơn vị | Phí cơ bản | Đơn giá/km | Đơn giá/kg |
|---|---:|---:|---:|
| GHN | 15000 | 2000 | 5000 |
| Viettel Post | 18000 | 1800 | 4000 |
| GrabExpress | 12000 | 3500 | 3000 |
| J&T Express | 16000 | 1900 | 4500 |

Các công thức và mức phí được giả định để thực hành,
không phải bảng giá chính thức của các đơn vị vận chuyển.

Với khoảng cách 10 km và trọng lượng 2 kg:

| Đơn vị | Phí vận chuyển (VND) |
|---|---:|
| GHN | 45000 |
| Viettel Post | 44000 |
| GrabExpress | 53000 |
| J&T Express | 44000 |

### 4.5. Áp dụng nguyên lý OCP

Khi tích hợp thêm J&T Express, chỉ cần tạo lớp
JTExpressShipping triển khai IShippingStrategy.

Không cần thay đổi mã nguồn ShippingFeeCalculator.

### 4.6. Ưu điểm và hạn chế

Ưu điểm:

- Dễ dàng thay đổi thuật toán khi chạy chương trình.
- Hỗ trợ mở rộng chức năng.
- Giảm các câu lệnh điều kiện phức tạp.

Hạn chế:

- Tăng số lượng class.
- Client cần lựa chọn Strategy phù hợp.

Mã nguồn: [Strategy](../src/strategy)

## 5. Builder Pattern

### 5.1. Khái niệm

Builder Pattern giúp xây dựng đối tượng phức tạp theo
từng bước, tách quá trình xây dựng khỏi đối tượng kết quả.

### 5.2. Cơ chế hoạt động

- Khởi tạo Builder với các thuộc tính bắt buộc.
- Sử dụng các phương thức để thiết lập thuộc tính tùy chọn.
- Trả về this để hỗ trợ gọi phương thức liên tiếp.
- Sử dụng build() để kiểm tra và tạo đối tượng hoàn chỉnh.

### 5.3. Ứng dụng thực tế

- Khởi tạo HTTP Client với nhiều tham số cấu hình.
- Xây dựng UserProfile.
- Xây dựng đối tượng đơn hàng.
- Khởi tạo các đối tượng có nhiều thuộc tính tùy chọn.

### 5.4. Thực hành

Sử dụng UserProfileBuilder để tạo hồ sơ người dùng.

Thuộc tính bắt buộc:

- username
- email

Thuộc tính tùy chọn:

- fullName
- phone
- address
- avatar

Ví dụ:

```typescript
const profile = new UserProfileBuilder(
    "user01",
    "user01@example.com"
)
    .setFullName("Nguyen Van An")
    .setAddress("Ha Noi")
    .build();
```

### 5.5. Ưu điểm và hạn chế

Ưu điểm:

- Tránh constructor có quá nhiều tham số.
- Mã nguồn dễ đọc.
- Linh hoạt khi xây dựng đối tượng.
- Hỗ trợ kiểm tra dữ liệu trước khi tạo đối tượng.

Hạn chế:

- Cần bổ sung lớp Builder.
- Không cần thiết đối với đối tượng quá đơn giản.

Mã nguồn: [Builder](../src/builder)

## 6. So sánh các Design Patterns

| Pattern | Nhóm | Mục đích |
|---|---|---|
| Singleton | Creational | Quản lý một instance dùng chung |
| Factory | Creational | Đóng gói quá trình khởi tạo |
| Strategy | Behavioral | Thay đổi thuật toán linh hoạt |
| Builder | Creational | Xây dựng đối tượng theo từng bước |

## 7. Kết luận

Việc kết hợp các nguyên lý SOLID và Design Patterns giúp
xây dựng hệ thống Backend có cấu trúc rõ ràng,
dễ kiểm thử, bảo trì và mở rộng.

Cần lựa chọn Design Pattern phù hợp với yêu cầu thực tế,
tránh làm phức tạp hệ thống khi không cần thiết.