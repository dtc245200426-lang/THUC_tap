# OrderProcessor trước khi Refactor

```javascript
class OrderProcessor {
    process(order) {
        // 1. Validate đơn hàng
        if (order.items.length === 0) {
            throw new Error("Order must have items");
        }

        // 2. Tính tiền
        let total = 0;
        for (let item of order.items) {
            total += item.price * item.quantity;
        }
        order.totalPrice = total;

        // 3. Ghi database dùng MySQL trực tiếp
        const db = new MySQLConnection();
        db.query("INSERT INTO orders VALUES ...", order);

        // 4. Gửi email thông báo
        const emailClient = new SMTPClient();
        emailClient.send(
            order.userEmail,
            "Order Processed",
            `Total: ${total}`
        );
    }
}
```