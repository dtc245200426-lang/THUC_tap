import { Order } from "./order";

export class OrderValidator {
    validate(order: Order): void {
        if (order.items.length === 0) {
            throw new Error("Order must have items");
        }

        if (!order.userEmail.trim()) {
            throw new Error("Customer email is required");
        }

        for (const item of order.items) {
            if (!Number.isFinite(item.price) || item.price < 0) {
                throw new Error("Invalid product price");
            }

            if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
                throw new Error("Invalid product quantity");
            }
        }
    }
}