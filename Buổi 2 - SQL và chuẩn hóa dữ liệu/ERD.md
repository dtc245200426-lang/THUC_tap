# Bài 1: Thiết kế cơ sở dữ liệu E-commerce

## Sơ đồ ERD

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    CATEGORIES ||--o{ PRODUCTS : contains
    ORDERS ||--|{ ORDER_ITEMS : includes
    PRODUCTS ||--o{ ORDER_ITEMS : belongs_to

    USERS {
        int user_id PK
        varchar full_name
        varchar email UK
        varchar phone
        text address
        varchar role
        timestamp created_at
    }

    CATEGORIES {
        int category_id PK
        varchar category_name UK
        text description
    }

    PRODUCTS {
        int product_id PK
        int category_id FK
        varchar product_name
        numeric price
        int stock_quantity
        text description
    }

    ORDERS {
        int order_id PK
        int user_id FK
        timestamp order_date
        numeric total_amount
        varchar status
        varchar payment_status
    }

    ORDER_ITEMS {
        int order_id PK, FK
        int product_id PK, FK
        int quantity
        numeric unit_price
    }
```

## Mối quan hệ giữa các thực thể

- Users - Orders (1:N): Một người dùng có thể đặt nhiều đơn hàng.
- Categories - Products (1:N): Một danh mục có thể chứa nhiều sản phẩm.
- Orders - Order_Items (1:N): Một đơn hàng gồm nhiều dòng chi tiết.
- Products - Order_Items (1:N): Một sản phẩm có thể xuất hiện trong nhiều đơn hàng.
- Orders - Products (N:N): Quan hệ nhiều-nhiều được giải quyết thông qua bảng Order_Items.

Bảng Order_Items sử dụng khóa chính phức hợp
(order_id, product_id) và lưu đơn giá tại thời điểm mua.