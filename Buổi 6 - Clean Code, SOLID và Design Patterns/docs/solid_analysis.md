# Bài 1: Phân tích và Refactor OrderProcessor

## 1. Phân tích mã nguồn ban đầu

Lớp OrderProcessor thực hiện đồng thời bốn nhiệm vụ:

- Kiểm tra tính hợp lệ của đơn hàng.
- Tính tổng giá trị đơn hàng.
- Lưu đơn hàng vào cơ sở dữ liệu MySQL.
- Gửi email thông báo cho khách hàng.

## 2. Các nguyên lý SOLID bị vi phạm

### 2.1. Single Responsibility Principle (SRP)

Các đoạn mã liên quan:

```javascript
if (order.items.length === 0) {
    throw new Error("Order must have items");
}
```

```javascript
let total = 0;

for (let item of order.items) {
    total += item.price * item.quantity;
}
```

```javascript
const db = new MySQLConnection();
db.query("INSERT INTO orders VALUES ...", order);
```

```javascript
const emailClient = new SMTPClient();
emailClient.send(
    order.userEmail,
    "Order Processed",
    `Total: ${total}`
);
```

Nguyên nhân:

OrderProcessor đảm nhận nhiều trách nhiệm khác nhau.
Khi thay đổi quy tắc kiểm tra, cách tính tiền, cơ sở dữ liệu
hoặc phương thức gửi thông báo thì đều có thể phải sửa lớp này.

Cách khắc phục:

- OrderValidator: kiểm tra đơn hàng.
- OrderCalculator: tính tổng giá trị đơn hàng.
- OrderRepository: lưu trữ đơn hàng.
- EmailService: gửi thông báo.
- OrderProcessor: điều phối quá trình xử lý đơn hàng.

### 2.2. Open/Closed Principle (OCP)

Các đoạn mã liên quan:

```javascript
const db = new MySQLConnection();
```

```javascript
const emailClient = new SMTPClient();
```

Nguyên nhân:

Lớp OrderProcessor phụ thuộc vào các công nghệ cụ thể.
Khi thay đổi MySQL sang PostgreSQL hoặc thay SMTP bằng
dịch vụ gửi email khác, phải sửa mã nguồn OrderProcessor.

Cách khắc phục:

Sử dụng interface cho chức năng lưu trữ và gửi thông báo.
Khi bổ sung implementation mới, lớp OrderProcessor
không cần thay đổi.

### 2.3. Dependency Inversion Principle (DIP)

Các đoạn mã liên quan:

```javascript
const db = new MySQLConnection();
const emailClient = new SMTPClient();
```

Nguyên nhân:

OrderProcessor là module cấp cao nhưng trực tiếp
khởi tạo và phụ thuộc vào các module cấp thấp
là MySQLConnection và SMTPClient.

Điều này làm tăng sự phụ thuộc giữa các thành phần,
gây khó khăn khi kiểm thử và thay đổi công nghệ.

Cách khắc phục:

- Khai báo interface IOrderRepository.
- Khai báo interface IEmailService.
- Truyền implementation thông qua constructor.
- Áp dụng Dependency Injection.

## 3. Đánh giá LSP và ISP

### Liskov Substitution Principle (LSP)

Đoạn mã ban đầu không thể hiện quan hệ kế thừa hoặc
thay thế kiểu đối tượng. Vì vậy, chưa đủ căn cứ
để kết luận có vi phạm LSP.

### Interface Segregation Principle (ISP)

Đoạn mã ban đầu không thể hiện interface có nhiều
phương thức không cần thiết. Vì vậy, chưa đủ căn cứ
để kết luận có vi phạm ISP.

## 4. Tổng hợp

| Nguyên lý | Đánh giá | Nguyên nhân |
|---|---|---|
| SRP | Vi phạm | Một lớp đảm nhận nhiều trách nhiệm |
| OCP | Hạn chế khả năng mở rộng | Phải sửa lớp khi thay công nghệ |
| LSP | Chưa đủ căn cứ | Không thể hiện quan hệ kế thừa |
| ISP | Chưa đủ căn cứ | Không thể hiện interface quá lớn |
| DIP | Vi phạm | Phụ thuộc trực tiếp vào lớp cụ thể |

## 5. Phương án Refactor

Phân chia các trách nhiệm thành những lớp chuyên biệt.

OrderProcessor nhận các dependency thông qua constructor
và không trực tiếp khởi tạo kết nối MySQL hoặc SMTPClient.

Thiết kế này giúp giảm sự phụ thuộc, tăng khả năng
kiểm thử và hỗ trợ mở rộng hệ thống.