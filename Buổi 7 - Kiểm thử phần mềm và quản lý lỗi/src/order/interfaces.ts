import { Order, CardDetails } from "./order";

export interface PaymentGateway {
    charge(
        amount: number,
        cardDetails: CardDetails
    ): Promise<boolean>;
}

export interface OrderRepository {
    findById(orderId: number): Promise<Order | null>;

    save(order: Order): Promise<void>;
}