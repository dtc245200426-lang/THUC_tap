# Race Condition - Tranh chấp dữ liệu

## 1. Khái niệm

Race Condition xảy ra khi nhiều tiến trình cùng truy cập
và thay đổi dữ liệu mà không có cơ chế kiểm soát đồng thời.

## 2. Bài toán rút tiền

- Số dư ban đầu: 100 USD.
- Giao dịch A rút 50 USD.
- Giao dịch B rút 80 USD.
- Hai giao dịch thực hiện đồng thời.

## 3. Mã giả có lỗi

    async function withdrawMoney(userId, amount) {
        const user = await db.query(
            "SELECT balance FROM users WHERE id = ?",
            [userId]
        );

        if (user.balance >= amount) {
            const newBalance = user.balance - amount;

            await db.query(
                "UPDATE users SET balance = ? WHERE id = ?",
                [newBalance, userId]
            );

            return true;
        }

        return false;
    }

## 4. Kịch bản xảy ra lỗi

| Bước | Giao dịch A | Giao dịch B | Số dư DB |
|---|---|---|---:|
| 1 | Đọc 100 USD | | 100 |
| 2 | | Đọc 100 USD | 100 |
| 3 | Kiểm tra hợp lệ | | 100 |
| 4 | | Kiểm tra hợp lệ | 100 |
| 5 | Cập nhật 50 USD | | 50 |
| 6 | | Cập nhật 20 USD | 20 |

## 5. Kết quả

- Số dư ban đầu: 100 USD.
- Tổng số tiền rút: 130 USD.
- Số dư cuối cùng: 20 USD.
- Chênh lệch do mất cập nhật: 50 USD.

Cả hai giao dịch báo thành công mặc dù tài khoản
không đủ tiền. Đây là hiện tượng Lost Update.

## 6. Nguyên nhân

- Hai giao dịch cùng đọc dữ liệu cũ.
- Kiểm tra và cập nhật không bảo đảm tính nguyên tử.
- Không có cơ chế kiểm soát truy cập đồng thời.
- Giao dịch sau ghi đè kết quả của giao dịch trước.

## 7. Giải pháp

### Pessimistic Locking

Sử dụng Transaction và SELECT FOR UPDATE
để khóa hàng dữ liệu trong quá trình xử lý.

### Optimistic Locking

Sử dụng cột version để phát hiện xung đột
khi nhiều giao dịch cập nhật cùng một dữ liệu.

### Atomic Update

Kiểm tra số dư trực tiếp trong câu lệnh UPDATE
để ngăn chặn việc rút tiền vượt quá số dư.

## 8. Kết luận

Kiểm soát đồng thời giúp đảm bảo tính toàn vẹn
và nhất quán dữ liệu trong hệ thống Backend.
