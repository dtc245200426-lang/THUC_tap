
# BẢO MẬT BACKEND CƠ BẢN

## 1. Password Hashing - Băm mật khẩu

Không lưu mật khẩu dưới dạng văn bản thuần (Plain Text).

Không sử dụng MD5 hoặc SHA256 đơn thuần để lưu mật khẩu.

Các thuật toán băm mật khẩu an toàn:

- Argon2id.
- bcrypt.
- PBKDF2.

Salt là chuỗi ngẫu nhiên riêng cho mỗi mật khẩu,
giúp hạn chế tấn công bằng bảng tra cứu Rainbow Table.

Khi đăng nhập, hệ thống sử dụng hàm xác minh mật khẩu
với giá trị password_hash đã lưu trong cơ sở dữ liệu.

## 2. SQL Injection (SQLi)

### Nguyên nhân

Dữ liệu người dùng được nối trực tiếp vào câu lệnh SQL,
khiến dữ liệu đầu vào có thể làm thay đổi logic truy vấn.

### Biện pháp phòng tránh

- Sử dụng Parameterized Queries.
- Sử dụng Prepared Statements.
- Kiểm tra dữ liệu đầu vào.
- Giới hạn quyền tài khoản Database.
- Không trả thông tin lỗi SQL chi tiết cho Client.

Ví dụ PostgreSQL:

```javascript
const query = "SELECT * FROM users WHERE username = $1";
const result = await db.query(query, [username]);
```

Mật khẩu phải được kiểm tra bằng hàm xác minh password_hash.

## 3. Cross-Site Scripting (XSS)

XSS là lỗ hổng cho phép mã JavaScript độc hại
được thực thi trong trình duyệt của người dùng.

Các loại XSS phổ biến:

- Stored XSS: Mã độc được lưu trong cơ sở dữ liệu.
- Reflected XSS: Mã độc được phản chiếu qua phản hồi.
- DOM-based XSS: Mã độc thực thi thông qua thao tác DOM.

### Biện pháp phòng tránh

- Kiểm tra và làm sạch dữ liệu đầu vào khi cần.
- Mã hóa dữ liệu đầu ra theo đúng ngữ cảnh.
- Không sử dụng innerHTML với dữ liệu không tin cậy.
- Sử dụng Content Security Policy (CSP).
- Sử dụng HttpOnly Cookie để hạn chế truy cập Cookie
  bằng JavaScript.

## 4. Cross-Site Request Forgery (CSRF)

CSRF là hình thức tấn công lợi dụng phiên đăng nhập
của người dùng để gửi yêu cầu trái phép đến Server.

Trình duyệt có thể tự động gửi Cookie xác thực
kèm theo yêu cầu, khiến Server nhầm tưởng yêu cầu
được thực hiện bởi người dùng hợp lệ.

### Biện pháp phòng tránh

- Sử dụng Anti-CSRF Token.
- Cấu hình Cookie SameSite=Lax hoặc Strict.
- Sử dụng Secure Cookie trên HTTPS.
- Kiểm tra Origin hoặc Referer khi phù hợp.
- Không sử dụng GET để thay đổi dữ liệu.

## 5. Cross-Origin Resource Sharing (CORS)

CORS là cơ chế cho phép Server xác định những Origin
nào được trình duyệt phép truy cập tài nguyên.

CORS không phải là cơ chế xác thực hoặc phân quyền.

### Cấu hình CORS an toàn

```http
Access-Control-Allow-Origin: https://frontend.example.com
Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

Nguyên tắc cấu hình:

- Chỉ cho phép Origin đáng tin cậy.
- Không sử dụng wildcard (*) khi cho phép Credentials.
- Chỉ cho phép HTTP Methods và Headers cần thiết.
- Kiểm tra Authentication và Authorization tại Backend.

## 6. Tổng hợp các biện pháp bảo mật

| Hạng mục | Rủi ro | Biện pháp phòng tránh |
| --- | --- | --- |
| Password | Lộ mật khẩu | Argon2id, bcrypt, Salt |
| SQL Injection | Thay đổi truy vấn SQL | Parameterized Queries |
| XSS | Thực thi JavaScript độc hại | Output Encoding, CSP |
| CSRF | Gửi yêu cầu trái phép | CSRF Token, SameSite |
| CORS | Cấu hình truy cập sai | Origin Allowlist |
| JWT | Đánh cắp hoặc giả mạo Token | HTTPS, kiểm tra chữ ký và thời hạn |
| Authorization | Truy cập vượt quyền | Kiểm tra Permission tại Backend |

## 7. Kết luận

Hệ thống Backend cần kết hợp xác thực danh tính,
phân quyền người dùng, bảo mật mật khẩu, kiểm tra
dữ liệu đầu vào và cấu hình truy cập an toàn.

Các biện pháp bảo mật cần được thực hiện đồng thời
để hạn chế rủi ro và bảo vệ dữ liệu người dùng.
