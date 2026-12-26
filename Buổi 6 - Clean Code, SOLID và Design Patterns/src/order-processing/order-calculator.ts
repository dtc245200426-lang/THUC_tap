import { OrderItem } from "./order";

export class OrderCalculator {
    calculateTotal(items: OrderItem[]): number {
        return items.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );
    }
}