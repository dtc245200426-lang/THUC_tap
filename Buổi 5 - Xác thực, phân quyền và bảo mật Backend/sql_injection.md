# BÀI 2: SQL INJECTION VÀ KHẮC PHỤC

## 1. Câu 75 - Phân tích lỗ hổng SQL Injection

Đoạn mã không an toàn:

```javascript
const query = "SELECT * FROM users WHERE username = '"
    + req.body.username
    + "' AND password = '"
    + req.body.password + "'";

db.execute(query);
```

### Nguyên nhân

Dữ liệu username và password được nối trực tiếp
vào câu lệnh SQL mà không sử dụng tham số.

Database có thể hiểu dữ liệu đầu vào là một phần
của cú pháp SQL thay vì dữ liệu thông thường.

### Phân tích

Dữ liệu đầu vào được chế tạo đặc biệt có thể
làm thay đổi điều kiện WHERE hoặc vô hiệu hóa
điều kiện kiểm tra mật khẩu.

Nếu ứng dụng không có cơ chế bảo vệ phù hợp,
kẻ tấn công có thể vượt qua bước xác thực.

### Hậu quả

- Truy cập trái phép vào hệ thống.
- Rò rỉ thông tin người dùng.
- Thay đổi hoặc xóa dữ liệu.
- Vi phạm quyền truy cập.

## 2. Câu 76 - Khắc phục bằng Parameterized Query

Ví dụ sử dụng Node.js và PostgreSQL:

```javascript
const username = req.body.username;
const password = req.body.password;

const query = `
    SELECT id, username, password_hash
    FROM users
    WHERE username = $1
`;

const result = await db.query(query, [username]);

if (result.rows.length === 0) {
    return res.status(401).json({
        message: "Invalid credentials"
    });
}

const user = result.rows[0];

const isValid = await bcrypt.compare(
    password,
    user.password_hash
);

if (!isValid) {
    return res.status(401).json({
        message: "Invalid credentials"
    });
}

return res.status(200).json({
    message: "Login successful"
});
```

## 3. Giải thích giải pháp

- $1 là tham số của câu lệnh SQL.
- Username được truyền riêng dưới dạng dữ liệu.
- Dữ liệu đầu vào không được nối vào câu lệnh SQL.
- Mật khẩu được xác minh bằng bcrypt.
- Database chỉ lưu password_hash.
- Không trả mật khẩu hoặc password_hash cho Client.

## 4. So sánh trước và sau cải thiện

| Tiêu chí | Nối chuỗi SQL | Parameterized Query |
|---|---|---|
| Xử lý dữ liệu | Nối trực tiếp | Truyền tham số |
| SQL Injection | Có nguy cơ | Được ngăn chặn tại truy vấn này |
| Mật khẩu | So sánh trực tiếp | Xác minh bằng bcrypt |
| Bảo mật | Thấp | Tốt hơn |
| Khuyến nghị | Không sử dụng | Nên sử dụng |

## 5. Biện pháp bảo mật bổ sung

- Kiểm tra dữ liệu đầu vào.
- Sử dụng Prepared Statements.
- Phân quyền tài khoản Database tối thiểu.
- Băm mật khẩu bằng bcrypt hoặc Argon2id.
- Giới hạn số lần đăng nhập thất bại.
- Không trả thông tin lỗi Database cho Client.

## 6. Kết luận

Parameterized Query giúp tách biệt câu lệnh SQL
và dữ liệu đầu vào, ngăn dữ liệu người dùng
làm thay đổi cấu trúc truy vấn.

Kết hợp với cơ chế băm mật khẩu và kiểm soát
quyền truy cập giúp nâng cao bảo mật Backend.
