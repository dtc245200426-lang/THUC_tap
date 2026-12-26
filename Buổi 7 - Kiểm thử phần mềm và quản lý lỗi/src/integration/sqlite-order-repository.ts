import { DatabaseSync } from "node:sqlite";
import { OrderRepository } from "../order/interfaces";
import { Order, OrderStatus } from "../order/order";

export class SqliteOrderRepository implements OrderRepository {
    constructor(
        private readonly db: DatabaseSync
    ) {}

    async findById(orderId: number): Promise<Order | null> {
        const row = this.db.prepare(
            "SELECT * FROM orders WHERE id = ?"
        ).get(orderId);

        if (!row) {
            return null;
        }

        return {
            id: Number(row.id),
            totalAmount: Number(row.total_amount),
            status: row.status as OrderStatus
        };
    }

    async save(order: Order): Promise<void> {
        this.db.prepare(`
            UPDATE orders
            SET total_amount = ?, status = ?
            WHERE id = ?
        `).run(
            order.totalAmount,
            order.status,
            order.id
        );
    }
}