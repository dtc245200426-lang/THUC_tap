# Bài 3 - Phân loại Log Levels trong nghiệp vụ rút tiền

## 1. Thông tin nghiệp vụ

- User ID: 999.
- Số tiền rút: 100 USD.
- Số dư ban đầu: 150 USD.
- Số dư sau giao dịch: 50 USD.

## 2. Phân tích Log Levels

| Bước | Nội dung Log | Log Level | Giải thích |
|---|---|---|---|
| 89 | Withdrawal request received | INFO | Ghi nhận yêu cầu nghiệp vụ bình thường |
| 90 | Balance validation successful | DEBUG | Thông tin kiểm tra điều kiện nghiệp vụ |
| 91 | Bank connection timeout, retry scheduled | WARN | Kết nối bất thường nhưng có thể thử lại |
| 92 | Bank transfer completed successfully | INFO | Ngân hàng xác nhận chuyển khoản thành công |
| 93 | Account balance updated successfully | INFO | Ghi nhận cập nhật dữ liệu thành công |
| 94 | Receipt email delivery failed | WARN | Email thất bại nhưng giao dịch chính vẫn thành công |

## 3. Giải thích trường hợp gửi email thất bại

Việc gửi email thất bại không làm thay đổi kết quả
của giao dịch rút tiền.

Mức WARN phù hợp khi đánh giá toàn bộ nghiệp vụ
rút tiền vì hệ thống vẫn hoàn thành giao dịch chính.

Nếu xét riêng dịch vụ Email và lỗi cần được xử lý
hoặc cảnh báo, có thể ghi nhận ở mức ERROR.

## 4. Correlation ID

Tất cả log trong cùng một giao dịch sử dụng chung
Request ID để hỗ trợ truy vết.

## 5. Bảo mật

Không ghi mật khẩu, mã PIN, số thẻ hoặc Token.

Số dư và số tiền trong đề bài là dữ liệu mô phỏng.
Log thực tế cần hạn chế ghi thông tin tài chính
cá nhân không cần thiết.

## 6. Kết luận

Giao dịch rút tiền được xử lý thành công.

Lỗi kết nối ngân hàng lần đầu được khắc phục
thông qua cơ chế thử lại.

Lỗi gửi email được ghi nhận nhưng không làm thất bại
giao dịch rút tiền.