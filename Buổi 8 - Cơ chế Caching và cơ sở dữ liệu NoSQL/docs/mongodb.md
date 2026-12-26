# MongoDB - Document Store

## 1. Khái niệm

MongoDB là cơ sở dữ liệu NoSQL dạng tài liệu,
lưu trữ dữ liệu dưới định dạng BSON.

BSON (Binary JSON) hỗ trợ các kiểu dữ liệu
như Date, ObjectId, Array và Document lồng nhau.

## 2. Thành phần cơ bản

| SQL | MongoDB |
|---|---|
| Database | Database |
| Table | Collection |
| Row | Document |
| Column | Field |
| Primary Key | _id |

## 3. Embedding

Embedding là phương pháp lưu các dữ liệu liên quan
trực tiếp bên trong cùng một Document.

Ví dụ: lưu danh sách bình luận trong Document bài đăng.

Ưu điểm là giảm số lượng truy vấn và thuận tiện
khi đọc các dữ liệu thường xuyên được sử dụng cùng nhau.

## 4. Referencing

Referencing sử dụng ID để tham chiếu đến
Document trong cùng hoặc khác Collection.

Phù hợp khi dữ liệu có kích thước lớn,
thường xuyên được cập nhật độc lập hoặc chia sẻ.

## 5. Giới hạn kích thước

MongoDB giới hạn kích thước BSON Document là 16 MiB.

Cần tránh lưu trữ các mảng có kích thước tăng
không giới hạn trong một Document.

## 6. Thiết kế dữ liệu bài đăng

Một Document bài đăng bao gồm:

- id
- title
- content
- author_id
- created_at
- tags
- likes
- comments

Danh sách comments chứa tối đa 50 bình luận mới nhất.

## 7. Ứng dụng

- Mạng xã hội.
- Quản lý nội dung.
- Danh mục sản phẩm.
- Lưu trữ dữ liệu có cấu trúc linh hoạt.
