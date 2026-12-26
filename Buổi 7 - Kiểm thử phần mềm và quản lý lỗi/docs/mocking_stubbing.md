# Mocking và Stubbing

## 1. Khái niệm

Mocking và Stubbing là các kỹ thuật giả lập dependency
để kiểm thử một đơn vị mã nguồn độc lập.

## 2. Stubbing

Stub là đối tượng giả lập trả về dữ liệu đã được
thiết lập trước khi phương thức được gọi.

Ví dụ:

OrderRepository.findById() trả về một đơn hàng
có trạng thái PENDING.

## 3. Mocking

Mock là đối tượng giả lập hỗ trợ ghi nhận và kiểm tra
các tương tác trong quá trình kiểm thử.

Mock có thể kiểm tra:

- Phương thức có được gọi hay không.
- Số lần phương thức được gọi.
- Các tham số được truyền vào.
- Hành vi của đối tượng trong quá trình thực thi.

## 4. So sánh Mock và Stub

| Tiêu chí | Stub | Mock |
|---|---|---|
| Giả lập dữ liệu trả về | Có | Có thể |
| Kiểm tra số lần gọi | Không phải mục đích chính | Có |
| Kiểm tra tham số | Không phải mục đích chính | Có |
| Mục đích | Cung cấp dữ liệu | Kiểm chứng tương tác |

## 5. Ứng dụng

- Giả lập truy vấn Database.
- Giả lập Payment Gateway.
- Giả lập Third-party API.
- Giả lập dịch vụ gửi email.

## 6. Lợi ích

- Kiểm thử nghiệp vụ độc lập.
- Giảm thời gian thực thi.
- Không ảnh hưởng dữ liệu thật.
- Dễ dàng kiểm tra các trường hợp thành công và thất bại.