# BÀI 2: PHÂN TÍCH VÀ LỰA CHỌN HTTP STATUS CODES

## Câu 60: Thanh toán đơn hàng thành công

Status Code: 201 Created

Giải thích:
Hệ thống đã xử lý thanh toán thành công và tạo
một bản ghi giao dịch mới. Vì một tài nguyên
mới được tạo nên sử dụng mã 201 Created.

## Câu 61: Đăng ký tài khoản thiếu mật khẩu

Status Code: 422 Unprocessable Entity

Giải thích:
Request có thể đúng cú pháp JSON nhưng dữ liệu
không đáp ứng yêu cầu nghiệp vụ vì mật khẩu
là trường bắt buộc.

## Câu 62: Sản phẩm đã bị xóa

Status Code: 404 Not Found

Giải thích:
Tài nguyên mà người dùng yêu cầu không còn
tồn tại trong hệ thống.

## Câu 63: Người dùng không có quyền Admin

Status Code: 403 Forbidden

Giải thích:
Người dùng đã được xác thực nhưng không có
quyền thực hiện chức năng xóa sản phẩm.

## Câu 64: Email đăng ký đã tồn tại

Status Code: 409 Conflict

Giải thích:
Email đăng ký bị trùng với dữ liệu hiện có
trong hệ thống, gây xung đột dữ liệu.

## Câu 65: Backend mất kết nối Database

Status Code: 500 Internal Server Error

Giải thích:
Backend không thể xử lý yêu cầu do xảy ra lỗi
kết nối cơ sở dữ liệu. Đây là lỗi phía Server.

Nếu hệ thống xác định dịch vụ chỉ tạm thời
không khả dụng, có thể sử dụng 503 Service Unavailable.

## Bảng tổng hợp kết quả

| Câu | Status Code | Reason Phrase |
|---|---|---|
| 60 | 201 | Created |
| 61 | 422 | Unprocessable Entity |
| 62 | 404 | Not Found |
| 63 | 403 | Forbidden |
| 64 | 409 | Conflict |
| 65 | 500 | Internal Server Error |

## Phân biệt các mã lỗi thường gặp

- 400: Request không hợp lệ.
- 401: Người dùng chưa được xác thực.
- 403: Người dùng không có quyền.
- 404: Không tìm thấy tài nguyên.
- 409: Xung đột với dữ liệu hiện có.
- 422: Dữ liệu không đáp ứng quy tắc kiểm tra.
- 500: Lỗi xử lý nội bộ Server.
- 503: Dịch vụ tạm thời không khả dụng.
