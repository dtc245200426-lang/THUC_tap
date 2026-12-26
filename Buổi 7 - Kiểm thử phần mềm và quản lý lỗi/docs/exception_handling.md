# Exception Handling

## 1. Khái niệm

Exception Handling là cơ chế phát hiện và xử lý
các ngoại lệ phát sinh trong quá trình chạy chương trình.

Mục đích là đảm bảo hệ thống xử lý lỗi phù hợp,
dễ bảo trì và bảo mật thông tin nội bộ.

## 2. Fail-fast

Fail-fast là nguyên tắc phát hiện và báo lỗi ngay
khi chương trình gặp trạng thái không hợp lệ.

Ví dụ:

- Tuổi người tham gia bảo hiểm nhỏ hơn 18.
- Đơn hàng không tồn tại.
- Dữ liệu đầu vào không hợp lệ.

Không nên che giấu lỗi bằng cách trả về giá trị
mặc định không phù hợp với nghiệp vụ.

## 3. Checked Exception

Checked Exception là ngoại lệ mà một số ngôn ngữ
như Java yêu cầu phải xử lý hoặc khai báo.

Ví dụ:

- IOException.
- SQLException.

## 4. Unchecked Exception

Unchecked Exception là ngoại lệ không bắt buộc
phải khai báo hoặc bắt tại thời điểm biên dịch.

Ví dụ trong Java:

- NullPointerException.
- IllegalArgumentException.
- ArithmeticException.

TypeScript và JavaScript không có cơ chế bắt buộc
khai báo Checked Exception như Java.

## 5. Global Exception Handling

Global Exception Handling là cơ chế xử lý
ngoại lệ tập trung tại một thành phần chung.

Các nhiệm vụ chính:

- Tiếp nhận ngoại lệ phát sinh từ ứng dụng.
- Ghi log phục vụ điều tra lỗi.
- Xác định HTTP Status Code phù hợp.
- Chuẩn hóa phản hồi lỗi dưới dạng JSON.
- Không trả Stacktrace và thông tin nội bộ cho client.

## 6. HTTP Status Codes

| Status Code | Ý nghĩa |
|---|---|
| 400 | Dữ liệu request không hợp lệ |
| 404 | Không tìm thấy tài nguyên |
| 422 | Dữ liệu vi phạm quy tắc nghiệp vụ |
| 500 | Lỗi nội bộ hệ thống |

## 7. Bảo mật thông tin lỗi

Không trả về cho client:

- Stacktrace.
- Mật khẩu cơ sở dữ liệu.
- Đường dẫn nội bộ của máy chủ.
- Access Token.
- Thông tin thẻ thanh toán.
- Chi tiết lỗi SQL.

Thông tin phục vụ điều tra lỗi được ghi tại máy chủ
và chỉ cung cấp cho người có quyền truy cập.

## 8. Kết luận

Global Exception Handling giúp giảm việc lặp lại
try-catch trong các hàm xử lý nghiệp vụ,
đồng thời chuẩn hóa và bảo mật phản hồi API.