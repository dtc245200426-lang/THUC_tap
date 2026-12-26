# Code Coverage

## 1. Khái niệm

Code Coverage là chỉ số đo lường mức độ mã nguồn
được thực thi trong quá trình kiểm thử.

## 2. Các loại Code Coverage

### 2.1. Line Coverage

Tỷ lệ phần trăm số dòng mã nguồn đã được thực thi
trong quá trình chạy test.

### 2.2. Branch Coverage

Tỷ lệ phần trăm các nhánh điều kiện đã được thực thi,
bao gồm các nhánh if, else và switch-case.

### 2.3. Function Coverage

Tỷ lệ phần trăm các hàm đã được gọi
trong quá trình kiểm thử.

## 3. Công thức tính

Coverage = (Số thành phần đã kiểm thử /
Tổng số thành phần cần kiểm thử) x 100%

## 4. Kết quả kiểm thử hàm calculatePremium

| Chỉ số | Kết quả |
|---|---:|
| Line Coverage | 100% |
| Branch Coverage | 100% |
| Function Coverage | 100% |

## 5. Ý nghĩa

Code Coverage giúp xác định các phần mã nguồn
chưa được thực thi trong quá trình kiểm thử.

Coverage đạt 100% không đồng nghĩa với việc
phần mềm không còn lỗi.

Chất lượng kiểm thử còn phụ thuộc vào dữ liệu đầu vào,
các trường hợp kiểm thử và độ chính xác của Assert.

## 6. Lệnh kiểm tra

npm run coverage