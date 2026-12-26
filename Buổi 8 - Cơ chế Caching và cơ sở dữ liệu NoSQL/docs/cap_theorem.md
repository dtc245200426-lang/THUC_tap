# Định lý CAP

## 1. Khái niệm

CAP Theorem mô tả sự đánh đổi giữa ba thuộc tính
của hệ thống phân tán:

- Consistency.
- Availability.
- Partition Tolerance.

## 2. Consistency (C)

Mọi thao tác đọc nhận được giá trị mới nhất
theo thứ tự nhất quán của các thao tác ghi.

Trong CAP, Consistency được hiểu theo nghĩa
nhất quán mạnh, thường là Linearizability.

## 3. Availability (A)

Mỗi yêu cầu gửi đến một nút còn hoạt động
đều nhận được phản hồi không báo lỗi.

Hệ thống vẫn phục vụ yêu cầu, nhưng dữ liệu
có thể chưa được đồng bộ hoàn toàn giữa các nút.

## 4. Partition Tolerance (P)

Khả năng xử lý khi mạng giữa các nút bị gián đoạn
hoặc thông điệp giữa các nút bị mất.

Đây là vấn đề cần được xem xét trong
các hệ thống phân tán.

## 5. Các lựa chọn trong CAP

### 5.1. CP - Consistency và Partition Tolerance

Ưu tiên tính nhất quán khi xảy ra phân vùng mạng.

Hệ thống có thể từ chối hoặc trì hoãn một số request
để tránh trả về dữ liệu không nhất quán.

Ví dụ nghiệp vụ:

- Quản lý tồn kho yêu cầu nhất quán mạnh.
- Kiểm soát dữ liệu giao dịch quan trọng.

### 5.2. AP - Availability và Partition Tolerance

Ưu tiên khả năng phục vụ request khi mạng bị phân vùng.

Các nút có thể tạm thời chứa dữ liệu khác nhau
và đồng bộ lại sau khi kết nối được khôi phục.

Ví dụ nghiệp vụ:

- Bảng tin mạng xã hội.
- Số lượt tương tác.
- Dữ liệu không yêu cầu nhất quán tức thời.

### 5.3. CA - Consistency và Availability

Có thể duy trì đồng thời Consistency và Availability
trong điều kiện không xảy ra phân vùng mạng.

Khi phân vùng mạng xảy ra, hệ thống phân tán
phải lựa chọn giữa việc đảm bảo C hoặc A.

## 6. Eventual Consistency

Eventual Consistency là mô hình trong đó
các bản sao dữ liệu có thể tạm thời khác nhau.

Nếu không có cập nhật mới và quá trình đồng bộ
hoạt động đầy đủ, dữ liệu sẽ hội tụ về cùng trạng thái.

## 7. Ví dụ thực tế

Giả sử hệ thống có hai máy chủ A và B.

Khi kết nối giữa hai máy chủ bị gián đoạn:

- CP: Có thể từ chối request tại một nút
  để đảm bảo tính nhất quán.
- AP: Tiếp tục phục vụ request và chấp nhận
  dữ liệu có thể tạm thời chưa đồng bộ.

## 8. Kết luận

CAP không có nghĩa mọi hệ thống chỉ luôn được
chọn hai trong ba thuộc tính ở mọi thời điểm.

Sự đánh đổi bắt buộc giữa C và A xuất hiện
khi xảy ra phân vùng mạng.

Việc lựa chọn phụ thuộc vào yêu cầu nghiệp vụ,
kiến trúc và cấu hình của hệ thống.
