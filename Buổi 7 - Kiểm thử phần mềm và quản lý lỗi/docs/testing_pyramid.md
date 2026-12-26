# Testing Pyramid

## 1. Khái niệm

Testing Pyramid là mô hình phân chia các loại kiểm thử
tự động trong quá trình phát triển phần mềm.

Mục đích là cân bằng giữa tốc độ kiểm thử, chi phí
thực hiện và khả năng phát hiện lỗi của hệ thống.

## 2. Sơ đồ Testing Pyramid

```text
                 /\
                /  \
               / E2E\
              / 5-10%\
             /--------\
            /Integration\
           /   15-20%    \
          /---------------\
         /    Unit Test    \
        /      70-80%       \
       /_____________________\
```

## 3. Các loại kiểm thử

### 3.1. Unit Testing

Kiểm thử từng đơn vị mã nguồn nhỏ nhất như hàm,
phương thức hoặc lớp một cách độc lập.

- Tỷ trọng tham khảo: 70-80%.
- Tốc độ thực hiện nhanh.
- Chi phí viết và bảo trì thấp.
- Không phụ thuộc trực tiếp vào cơ sở dữ liệu hoặc API thật.

### 3.2. Integration Testing

Kiểm thử sự phối hợp giữa các module hoặc thành phần
trong hệ thống.

- Tỷ trọng tham khảo: 15-20%.
- Kiểm tra sự tương tác với Database, Cache và API.
- Phức tạp và chậm hơn Unit Test.
- Nên sử dụng môi trường kiểm thử riêng.

### 3.3. End-to-End Testing

Kiểm thử toàn bộ luồng hoạt động của hệ thống
từ góc nhìn người dùng.

- Tỷ trọng tham khảo: 5-10%.
- Kiểm tra toàn bộ quá trình xử lý nghiệp vụ.
- Có thể bao gồm Frontend, Backend và Database.
- Chi phí thực hiện và bảo trì cao.

## 4. So sánh

| Tiêu chí | Unit Test | Integration Test | E2E Test |
|---|---|---|---|
| Phạm vi | Hàm hoặc lớp | Nhiều thành phần | Toàn hệ thống |
| Tốc độ | Nhanh | Trung bình | Chậm |
| Chi phí | Thấp | Trung bình | Cao |
| Số lượng | Nhiều | Trung bình | Ít |
| Phụ thuộc bên ngoài | Thường được giả lập | Có thể sử dụng thật | Thường sử dụng hệ thống tích hợp |

## 5. Vai trò của kiểm thử tự động

- Phát hiện lỗi sớm.
- Giảm lỗi khi thay đổi mã nguồn.
- Hỗ trợ Refactor.
- Nâng cao chất lượng phần mềm.
- Hỗ trợ quy trình CI/CD.

## 6. Kết luận

Nên ưu tiên Unit Test, bổ sung Integration Test
cho các thành phần cần tương tác và sử dụng E2E Test
cho những luồng nghiệp vụ quan trọng.

Tỷ trọng kiểm thử cần được điều chỉnh theo đặc điểm
và yêu cầu thực tế của từng dự án.
