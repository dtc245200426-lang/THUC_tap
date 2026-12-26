# Bài 1 - Unit Test tính phí bảo hiểm

## 1. Quy tắc nghiệp vụ

- Tuổi dưới 18: phát sinh ngoại lệ.
- Phí bảo hiểm cơ bản: 100.
- Tuổi trên 50: cộng thêm 50.
- Người hút thuốc: nhân phí bảo hiểm với 1.5.

## 2. Danh sách Test Case

| ID | Tuổi | Hút thuốc | Kết quả mong đợi |
|---|---:|---|---|
| TC01 | 17 | Không | Age must be at least 18 |
| TC02 | 18 | Không | 100 |
| TC03 | 50 | Không | 100 |
| TC04 | 51 | Không | 150 |
| TC05 | 50 | Có | 150 |
| TC06 | 51 | Có | 225 |

## 3. Phương pháp kiểm thử

Các test case được tổ chức theo mô hình AAA:

- Arrange: Chuẩn bị dữ liệu đầu vào.
- Act: Thực thi hàm calculatePremium.
- Assert: Kiểm chứng kết quả mong đợi.

## 4. Kết quả Code Coverage

| Chỉ số | Kết quả |
|---|---:|
| Line Coverage | 100% |
| Branch Coverage | 100% |
| Function Coverage | 100% |

## 5. Kết luận

Các trường hợp kiểm thử bao phủ các nhánh điều kiện,
giá trị biên và trường hợp phát sinh ngoại lệ.