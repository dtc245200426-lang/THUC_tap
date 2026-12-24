# HTTP PROTOCOL

## 1. Mô hình Client - Server

HTTP hoạt động theo mô hình Request - Response.
Client gửi yêu cầu, Server xử lý và trả về kết quả.

HTTP là giao thức phi trạng thái (Stateless).

## 2. HTTP Request

- Request Line: Method, URI, HTTP Version.
- Request Headers: Host, Content-Type,
  Authorization, User-Agent.
- Request Body: Dữ liệu gửi lên Server.

## 3. HTTP Response

- Status Line: Phiên bản HTTP và mã trạng thái.
- Response Headers: Thông tin phản hồi.
- Response Body: Dữ liệu trả về.

## 4. HTTP Methods

| Method | Chức năng |
|---|---|
| GET | Lấy dữ liệu |
| POST | Tạo tài nguyên |
| PUT | Thay thế toàn bộ |
| PATCH | Cập nhật một phần |
| DELETE | Xóa tài nguyên |

## 5. State Management

- Cookie: Lưu thông tin trên Client.
- Session: Lưu trạng thái phiên trên Server.
- Token: Xác thực người dùng khi gọi API.

## 6. HTTP Status Codes

| Nhóm | Ý nghĩa |
|---|---|
| 1xx | Thông tin |
| 2xx | Thành công |
| 3xx | Chuyển hướng |
| 4xx | Lỗi phía Client |
| 5xx | Lỗi phía Server |

## 7. Kết quả thực hành Postman

- GET /posts: 200 OK.
- GET /posts/999999: 404 Not Found.

API kiểm thử: JSONPlaceholder.

Các thao tác ghi dữ liệu chỉ được mô phỏng,
không lưu thay đổi vĩnh viễn trên Server.