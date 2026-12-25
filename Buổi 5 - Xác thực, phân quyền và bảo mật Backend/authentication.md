# AUTHENTICATION - XÁC THỰC DANH TÍNH

## 1. Authentication và Authorization

- Authentication: Xác định danh tính người dùng.
- Authorization: Xác định quyền hạn của người dùng.

Ví dụ:
- Đăng nhập bằng tài khoản và mật khẩu là Authentication.
- Kiểm tra quyền xóa bài viết là Authorization.

## 2. Session-based và Token-based Authentication

| Tiêu chí | Session-based | Token-based (JWT) |
|---|---|---|
| Lưu trữ | Server | Client lưu token |
| Xác thực | Session ID | Access Token |
| Mở rộng hệ thống | Cần chia sẻ Session | Dễ mở rộng |
| Thu hồi | Xóa Session | Thu hồi token hoặc chờ hết hạn |
| Trạng thái | Stateful | Có thể Stateless |

## 3. JSON Web Token (JWT)

JWT có chữ ký thường gồm ba phần:

Header.Payload.Signature

- Header: Chứa loại token và thuật toán ký.
- Payload: Chứa các thông tin Claims.
- Signature: Dùng để kiểm tra tính toàn vẹn và xác thực token.

Các Claims phổ biến:

- sub: Định danh người dùng.
- iat: Thời điểm phát hành.
- exp: Thời điểm hết hạn.
- iss: Đơn vị phát hành token.
- aud: Đối tượng sử dụng token.

JWT được ký không đồng nghĩa với được mã hóa.
Không lưu mật khẩu hoặc dữ liệu bí mật trong Payload.

## 4. Access Token và Refresh Token

| Tiêu chí | Access Token | Refresh Token |
|---|---|---|
| Mục đích | Truy cập API | Xin Access Token mới |
| Thời hạn ví dụ | 15 phút | 7 ngày |
| Nơi gửi | API Server | Authorization Server |
| Tần suất | Khi gọi API | Khi cần gia hạn |

Refresh Token cần được bảo vệ, hỗ trợ thu hồi
và thay mới sau khi sử dụng.

## 5. OAuth 2.0

OAuth 2.0 là framework ủy quyền cho phép ứng dụng
truy cập tài nguyên thay mặt người dùng.

Các thành phần:

- Resource Owner: Chủ sở hữu tài nguyên.
- Client: Ứng dụng yêu cầu quyền truy cập.
- Authorization Server: Máy chủ cấp token.
- Resource Server: Máy chủ cung cấp tài nguyên.

Các luồng phổ biến:

- Authorization Code Flow kết hợp PKCE.
- Client Credentials Flow.

OAuth 2.0 tập trung vào ủy quyền.
OpenID Connect bổ sung chức năng xác thực danh tính.

## 6. HTTP Status Codes

- 200 OK: Xử lý thành công.
- 401 Unauthorized: Thiếu thông tin xác thực hoặc token không hợp lệ.
- 403 Forbidden: Không có quyền truy cập tài nguyên.
