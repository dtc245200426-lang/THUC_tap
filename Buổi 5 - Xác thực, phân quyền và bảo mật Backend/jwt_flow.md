# BÀI 1: LUỒNG HOẠT ĐỘNG JWT VÀ REFRESH TOKEN

## Câu 72, 73, 74

```mermaid
sequenceDiagram
    autonumber

    participant C as Client
    participant A as Authorization Server
    participant S as API Server

    Note over C,A: Câu 72 - Đăng nhập

    C->>A: POST /api/v1/auth/login
    A->>A: Kiểm tra tài khoản và mật khẩu
    A->>A: Tạo Access Token và Refresh Token
    A-->>C: 200 OK - Trả về bộ Token
    C->>C: Lưu Token an toàn

    Note over C,S: Câu 73 - Truy cập API

    C->>S: GET /api/v1/users/me
    Note over C,S: Authorization Bearer Access Token
    S->>S: Kiểm tra chữ ký và thời hạn
    S->>S: Kiểm tra quyền truy cập
    S-->>C: 200 OK - Thông tin cá nhân

    Note over C,S: Câu 74 - Access Token hết hạn

    C->>S: GET /api/v1/users/me
    S->>S: Phát hiện Token hết hạn
    S-->>C: 401 Unauthorized

    C->>A: POST /api/v1/auth/refresh
    A->>A: Kiểm tra Refresh Token

    alt Refresh Token hợp lệ
        A->>A: Thu hồi Refresh Token cũ
        A->>A: Tạo bộ Token mới
        A-->>C: 200 OK - Bộ Token mới
        C->>C: Cập nhật Token
        C->>S: Gọi lại API với Access Token mới
        S->>S: Xác minh Token và quyền truy cập
        S-->>C: 200 OK
    else Refresh Token không hợp lệ
        A-->>C: 401 Unauthorized
        C->>C: Xóa Token và yêu cầu đăng nhập lại
    end
```

## Giải thích

### Câu 72

Client gửi thông tin đăng nhập đến Authorization Server.
Sau khi xác thực thành công, Server cấp Access Token
và Refresh Token.

### Câu 73

Client gửi Access Token trong Authorization Header.
API Server kiểm tra chữ ký, thời hạn và quyền truy cập.
Nếu hợp lệ, Server trả về thông tin cá nhân.

### Câu 74

Khi Access Token hết hạn, API Server trả về 401.
Client sử dụng Refresh Token để yêu cầu bộ Token mới.
Nếu Refresh Token hợp lệ, Client cập nhật Token
và thực hiện lại Request ban đầu.

Nếu Refresh Token không hợp lệ hoặc đã hết hạn,
người dùng phải đăng nhập lại.
