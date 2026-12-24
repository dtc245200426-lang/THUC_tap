# Bài 2: Chuẩn hóa dữ liệu

## 1. Phân tích dữ liệu ban đầu

| Employee_ID | Name | Project_ID | Project_Name | Project_Budget | Role_In_Project | Hourly_Rate |
|---|---|---|---|---:|---|---:|
| E001 | Trần Văn A | P100 | Website E-commerce | 50000 | Backend Dev | 50 |
| E001 | Trần Văn A | P200 | Mobile App | 30000 | Team Lead | 60 |
| E002 | Lê Thị B | P100 | Website E-commerce | 50000 | Frontend Dev | 45 |

Khóa chính phức hợp: (Employee_ID, Project_ID).

Các phụ thuộc hàm:

- Employee_ID -> Name.
- Project_ID -> Project_Name, Project_Budget.
- (Employee_ID, Project_ID) -> Role_In_Project, Hourly_Rate.

## 2. Xác định dạng chuẩn

Bảng dữ liệu đạt 1NF vì mỗi trường chứa một giá trị
nguyên tố và không có nhóm thuộc tính lặp.

Bảng vi phạm 2NF vì Name chỉ phụ thuộc vào Employee_ID,
còn Project_Name và Project_Budget chỉ phụ thuộc vào
Project_ID. Các thuộc tính này không phụ thuộc toàn bộ
khóa chính phức hợp.

Do chưa đạt 2NF nên bảng cũng chưa đạt 3NF.

Việc lưu trữ dữ liệu trong một bảng gây ra các vấn đề:

- Insert Anomaly: Không thể thêm thông tin dự án mới
  một cách độc lập khi chưa có nhân viên tham gia.
- Update Anomaly: Khi thay đổi ngân sách dự án,
  phải cập nhật nhiều bản ghi.
- Delete Anomaly: Khi xóa nhân viên cuối cùng của
  một dự án, thông tin dự án có thể bị mất.

## 3. Phân rã dữ liệu về 3NF

### 3.1. Employees

| Employee_ID (PK) | Name |
|---|---|
| E001 | Trần Văn A |
| E002 | Lê Thị B |

### 3.2. Projects

| Project_ID (PK) | Project_Name | Project_Budget |
|---|---|---:|
| P100 | Website E-commerce | 50000 |
| P200 | Mobile App | 30000 |

### 3.3. Employee_Projects

| Employee_ID (PK, FK) | Project_ID (PK, FK) | Role_In_Project | Hourly_Rate |
|---|---|---|---:|
| E001 | P100 | Backend Dev | 50 |
| E001 | P200 | Team Lead | 60 |
| E002 | P100 | Frontend Dev | 45 |

## 4. Sơ đồ ERD

```mermaid
erDiagram
    EMPLOYEES ||--o{ EMPLOYEE_PROJECTS : participates
    PROJECTS ||--o{ EMPLOYEE_PROJECTS : contains

    EMPLOYEES {
        varchar employee_id PK
        varchar name
    }

    PROJECTS {
        varchar project_id PK
        varchar project_name
        numeric project_budget
    }

    EMPLOYEE_PROJECTS {
        varchar employee_id PK, FK
        varchar project_id PK, FK
        varchar role_in_project
        numeric hourly_rate
    }
```

## 5. Kết luận

Sau khi chuẩn hóa, các thuộc tính không khóa phụ thuộc
đầy đủ vào khóa chính và không tồn tại phụ thuộc bắc cầu
theo các phụ thuộc hàm đã xác định.

Giả định mức lương theo giờ được xác định theo từng
nhân viên trong từng dự án.

Ba bảng đáp ứng dạng chuẩn 3NF. Việc phân rã giúp
giảm trùng lặp dữ liệu, hạn chế bất thường khi thêm,
sửa, xóa và đảm bảo tính nhất quán của dữ liệu.