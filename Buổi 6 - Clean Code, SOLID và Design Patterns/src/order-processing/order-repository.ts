import { Order } from "./order";
import { IOrderRepository } from "./interfaces";

export class MySQLOrderRepository implements IOrderRepository {
    save(order: Order): void {
        console.log(
            `[MySQL Simulation] Order #${order.id} saved`
        );
    }
}

export class InMemoryOrderRepository implements IOrderRepository {
    private readonly orders: Order[] = [];

    save(order: Order): void {
        this.orders.push(structuredClone(order));
    }

    findAll(): Order[] {
        return structuredClone(this.orders);
    }
}