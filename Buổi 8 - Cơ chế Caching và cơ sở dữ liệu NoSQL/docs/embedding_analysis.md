# Bài 2 - Phân tích Embedding trong MongoDB

## 1. Thiết kế RDBMS truyền thống

Dữ liệu được phân chia thành các bảng:

- posts
- users
- comments
- post_likes
- tags
- post_tags

Các bảng được liên kết thông qua khóa ngoại.
Khi đọc thông tin bài đăng và bình luận,
ứng dụng có thể cần thực hiện JOIN.

## 2. Thiết kế Embedding trong MongoDB

Thông tin bài đăng, tags, likes và comments
được lưu trong cùng một Document.

Danh sách comments được giới hạn
tối đa 50 bình luận mới nhất.

## 3. Hai ưu điểm

### 3.1. Giảm số lượng truy vấn

Có thể đọc thông tin bài đăng và các bình luận
trong cùng một truy vấn Document.

Giảm nhu cầu JOIN giữa các bảng.

### 3.2. Tăng tính trực quan và hiệu quả đọc

Dữ liệu liên quan được tổ chức cùng nhau,
phù hợp với các API thường xuyên trả về
bài đăng kèm danh sách bình luận.

## 4. Hai nhược điểm

### 4.1. Giới hạn kích thước Document

MongoDB giới hạn BSON Document ở mức 16 MiB.

Nếu danh sách likes hoặc comments tăng liên tục,
Document có thể trở nên quá lớn.

### 4.2. Khó quản lý dữ liệu độc lập

Việc cập nhật, tìm kiếm và quản lý các dữ liệu
lồng nhau có thể phức tạp khi số lượng dữ liệu lớn.

Dữ liệu được sao chép giữa nhiều Document
cũng có thể phát sinh vấn đề đồng bộ.

## 5. Giải pháp

- Giới hạn tối đa 50 bình luận mới nhất.
- Sử dụng Embedding cho dữ liệu thường được đọc cùng nhau.
- Sử dụng Referencing cho dữ liệu có kích thước lớn.
- Tách bình luận cũ sang Collection riêng nếu cần lưu lịch sử.
- Tách likes sang Collection riêng nếu số lượng tăng lớn.

## 6. Kết luận

Embedding phù hợp với chức năng đọc bài đăng
kèm theo các dữ liệu liên quan.

Cần kết hợp Embedding và Referencing
để kiểm soát kích thước Document và khả năng mở rộng.
