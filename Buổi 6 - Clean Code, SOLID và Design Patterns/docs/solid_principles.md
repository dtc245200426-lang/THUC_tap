# Nguyên lý thiết kế SOLID

## 1. Tổng quan

SOLID là tập hợp 5 nguyên lý thiết kế hướng đối tượng,
giúp mã nguồn dễ bảo trì, kiểm thử và mở rộng.

## 2. Single Responsibility Principle (SRP)

Nguyên lý đơn trách nhiệm.

Một lớp chỉ nên có một lý do duy nhất để thay đổi.

Ví dụ vi phạm:
OrderService vừa tính tiền, lưu dữ liệu và gửi email.

Cách khắc phục:

- OrderService: xử lý nghiệp vụ đơn hàng.
- OrderRepository: lưu trữ dữ liệu.
- EmailService: gửi email thông báo.

## 3. Open/Closed Principle (OCP)

Nguyên lý mở/đóng.

Mã nguồn nên mở cho việc mở rộng nhưng đóng đối với
việc sửa đổi.

Ví dụ:
Hệ thống hỗ trợ nhiều phương thức thanh toán thông qua
interface PaymentMethod.

Khi thêm phương thức thanh toán mới, chỉ cần tạo lớp
triển khai interface mà không sửa lớp xử lý thanh toán.

## 4. Liskov Substitution Principle (LSP)

Nguyên lý thay thế Liskov.

Đối tượng thuộc lớp con phải có thể thay thế đối tượng
thuộc lớp cha mà không làm sai hành vi của chương trình.

Ví dụ vi phạm:
Lớp Bird có phương thức fly(), nhưng lớp Penguin
kế thừa Bird và không thể bay.

Cách khắc phục:
Tách hành vi di chuyển và hành vi bay thành các
interface phù hợp.

## 5. Interface Segregation Principle (ISP)

Nguyên lý phân tách interface.

Một lớp không nên bị ép triển khai các phương thức
mà nó không sử dụng.

Ví dụ:
Thay vì sử dụng một interface bao gồm print() và scan(),
có thể tách thành Printer và Scanner.

Máy in thông thường chỉ cần triển khai Printer.
Máy đa chức năng triển khai cả hai interface.

## 6. Dependency Inversion Principle (DIP)

Nguyên lý đảo ngược phụ thuộc.

Module cấp cao và module cấp thấp nên phụ thuộc vào
abstraction thay vì phụ thuộc trực tiếp vào nhau.

Ví dụ:
UserController không khởi tạo trực tiếp
UserPostgresRepository mà phụ thuộc vào UserRepository.

Repository cụ thể được truyền vào thông qua constructor.

Dependency Injection giúp thay thế implementation
mà không phải chỉnh sửa lớp xử lý nghiệp vụ.

IoC Container có thể được sử dụng để quản lý và cung cấp
các dependency cho ứng dụng.

## 7. Tổng kết

| Nguyên lý | Ý nghĩa |
|---|---|
| SRP | Mỗi lớp có một trách nhiệm chính |
| OCP | Mở rộng mà không sửa logic hiện có |
| LSP | Lớp con thay thế được lớp cha |
| ISP | Phân chia interface theo chức năng |
| DIP | Phụ thuộc vào abstraction |

Việc áp dụng SOLID giúp giảm sự phụ thuộc giữa các
thành phần và nâng cao chất lượng mã nguồn.