import { Order } from "./order";

export interface IOrderRepository {
    save(order: Order): void;
}

export interface IEmailService {
    send(
        email: string,
        subject: string,
        message: string
    ): void;
}