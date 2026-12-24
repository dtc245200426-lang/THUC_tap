# BÀI 1: THIẾT KẾ RESTFUL API - BLOG SYSTEM

## 1. Yêu cầu hệ thống

- Xem danh sách bài viết.
- Phân trang, lọc theo danh mục.
- Sắp xếp bài viết theo ngày tạo.
- Xem chi tiết bài viết.
- Tạo, cập nhật và xóa bài viết.
- Xem và tạo bình luận dưới bài viết.

## 2. Tài nguyên hệ thống

| Resource | Chức năng |
|---|---|
| Users | Người dùng |
| Categories | Danh mục |
| Posts | Bài viết |
| Comments | Bình luận |

## 3. Câu 57: Thiết kế API Endpoints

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

Nguyên tắc thiết kế:

- Sử dụng danh từ số nhiều cho tài nguyên.
- Sử dụng HTTP Method để xác định hành động.
- Sử dụng URI phân cấp cho bình luận.
- Sử dụng URI Versioning với tiền tố /api/v1.

## 4. Câu 58: Tham số đầu vào

### 4.1. Path Parameters

| Parameter | Type | Required |
|---|---|---|
| postId | integer | true |

### 4.2. Query Parameters

| Parameter | Type | Default | Description |
|---|---|---|---|
| page | integer | 1 | Số trang |
| limit | integer | 10 | Số bản ghi mỗi trang |
| categoryId | integer | - | Lọc theo danh mục |
| sort | string | createdAt | Trường sắp xếp |
| order | string | desc | Thứ tự sắp xếp |

Giới hạn limit từ 1 đến 100.

### 4.3. Request Body

Tạo hoặc thay thế bài viết:

```json
{
    "title": "Hoc RESTful API",
    "content": "Noi dung bai viet",
    "categoryId": 2
}
```

Cập nhật một phần bài viết:

```json
{
    "title": "Tieu de moi"
}
```

Tạo bình luận:

```json
{
    "content": "Bai viet rat huu ich"
}
```

## 5. Câu 59: Response

### 5.1. Response thành công

| Status Code | Ý nghĩa |
|---|---|
| 200 OK | Lấy hoặc cập nhật thành công |
| 201 Created | Tạo tài nguyên thành công |
| 204 No Content | Xóa thành công |

### 5.2. Response thất bại

| Status Code | Ý nghĩa |
|---|---|
| 400 Bad Request | Request không hợp lệ |
| 401 Unauthorized | Chưa xác thực |
| 403 Forbidden | Không có quyền truy cập |
| 404 Not Found | Không tìm thấy tài nguyên |
| 409 Conflict | Xung đột dữ liệu |
| 422 Unprocessable Entity | Dữ liệu sai logic nghiệp vụ |
| 500 Internal Server Error | Lỗi hệ thống |

## 6. Authentication

Sử dụng Bearer Token để xác thực người dùng.

Các thao tác đọc bài viết được truy cập công khai.

Các thao tác tạo, sửa, xóa và bình luận yêu cầu
người dùng đăng nhập.

Chỉ chủ sở hữu bài viết hoặc Admin có quyền
cập nhật và xóa bài viết.

## 7. Pagination

Sử dụng Offset-based Pagination.

OFFSET = (page - 1) * limit

Phản hồi danh sách bao gồm dữ liệu và thông tin
phân trang: page, limit, totalItems, totalPages.

Sắp xếp theo createdAt và id để đảm bảo thứ tự
ổn định khi các bài viết có cùng thời gian tạo.

## 8. API Versioning

Phiên bản hiện tại: /api/v1.

Khi có thay đổi không tương thích, có thể phát
triển phiên bản mới tại /api/v2.

## 9. Kết luận

API được thiết kế theo nguyên tắc RESTful,
hỗ trợ phân trang, lọc, sắp xếp, xác thực
và chuẩn hóa thông báo lỗi.