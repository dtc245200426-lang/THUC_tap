# Integration Testing

## 1. Khái niệm

Integration Testing là phương pháp kiểm thử sự phối hợp
và tương tác giữa các module trong hệ thống.

## 2. Phạm vi kiểm thử

- Service và Repository.
- Repository và Database.
- API và các module nghiệp vụ.
- Cache và các dịch vụ bên ngoài.

## 3. Môi trường kiểm thử

Không nên sử dụng chung cơ sở dữ liệu Development
hoặc Production để thực hiện Integration Test.

Có thể sử dụng:

- In-memory Database như SQLite hoặc H2.
- Testcontainers để tạo môi trường kiểm thử độc lập.
- Database riêng dành cho kiểm thử.

## 4. Nội dung thực hành

Sử dụng SQLite In-memory Database để kiểm tra
quá trình xử lý thanh toán đơn hàng.

Các thành phần:

- OrderService: xử lý nghiệp vụ.
- SqliteOrderRepository: truy xuất và cập nhật dữ liệu.
- SQLite Database: lưu trữ trạng thái đơn hàng.
- PaymentGateway: giả lập kết quả thanh toán.

## 5. Các trường hợp kiểm thử

| ID | Trường hợp | Kết quả mong đợi |
|---|---|---|
| IT01 | Thanh toán thành công | Database cập nhật PAID |
| IT02 | Thanh toán thất bại | Database giữ trạng thái PENDING |
| IT03 | Đơn hàng không tồn tại | Phát sinh ngoại lệ |

## 6. Kết luận

Integration Testing giúp kiểm tra luồng dữ liệu
và khả năng phối hợp giữa các thành phần.

Cơ sở dữ liệu trong bộ nhớ được tạo riêng cho mỗi
test case và được đóng sau khi kiểm thử hoàn thành.