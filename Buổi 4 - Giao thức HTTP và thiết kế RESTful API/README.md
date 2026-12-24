# BUỔI 4: HTTP PROTOCOL & RESTFUL API

## 1. Mục tiêu

- Tìm hiểu giao thức HTTP.
- Hiểu cấu trúc HTTP Request và Response.
- Phân biệt các HTTP Status Codes.
- Thiết kế RESTful API cho hệ thống Blog.
- Viết đặc tả API theo chuẩn OpenAPI 3.0.
- Thực hành gửi HTTP Request bằng Postman.

## 2. Công cụ sử dụng

- Visual Studio Code
- Postman
- Swagger Editor
- Git và GitHub
- JSONPlaceholder

## 3. Cấu trúc thư mục

| File | Nội dung |
|---|---|
| README.md | Giới thiệu bài thực hành |
| http_protocol.md | Kiến thức HTTP |
| rest_api_design.md | Thiết kế RESTful API |
| openapi.yaml | Đặc tả OpenAPI 3.0.3 |
| http_status_codes.md | Bài tập HTTP Status Codes |
| http_practice.http | Các HTTP Request thực hành |

## 4. Danh sách API

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/v1/posts | Danh sách bài viết |
| POST | /api/v1/posts | Tạo bài viết |
| GET | /api/v1/posts/{postId} | Chi tiết bài viết |
| PUT | /api/v1/posts/{postId} | Thay thế bài viết |
| PATCH | /api/v1/posts/{postId} | Cập nhật một phần |
| DELETE | /api/v1/posts/{postId} | Xóa bài viết |
| GET | /api/v1/posts/{postId}/comments | Danh sách bình luận |
| POST | /api/v1/posts/{postId}/comments | Tạo bình luận |

## 5. Kết quả bài tập HTTP Status Codes

| Câu | Status Code |
|---|---|
| 60 | 201 Created |
| 61 | 422 Unprocessable Entity |
| 62 | 404 Not Found |
| 63 | 403 Forbidden |
| 64 | 409 Conflict |
| 65 | 500 Internal Server Error |

## 6. Hướng dẫn kiểm tra

### Swagger Editor

1. Truy cập https://editor.swagger.io/
2. Mở file openapi.yaml.
3. Sao chép nội dung vào Swagger Editor.
4. Kiểm tra Endpoints, Parameters và Schemas.

### Postman

Sử dụng API kiểm thử:

https://jsonplaceholder.typicode.com

Thực hiện các Request trong file http_practice.http.

JSONPlaceholder chỉ mô phỏng các thao tác ghi dữ liệu,
không lưu thay đổi vĩnh viễn.

## 7. Kết luận

Bài thực hành tập trung vào thiết kế RESTful API,
phân trang, lọc dữ liệu, sắp xếp, xác thực,
chuẩn hóa phản hồi và xử lý lỗi HTTP.

Phạm vi bài tập là thiết kế API và thực hành HTTP,
chưa triển khai Backend thực tế.
