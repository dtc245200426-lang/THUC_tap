import { CardDetails } from "./order";

import {
    PaymentGateway,
    OrderRepository
} from "./interfaces";

export class OrderService {
    constructor(
        private readonly paymentGateway: PaymentGateway,
        private readonly orderRepository: OrderRepository
    ) {}

    async completeOrder(
        orderId: number,
        cardDetails: CardDetails
    ): Promise<boolean> {
        const order = await this.orderRepository.findById(
            orderId
        );

        if (!order || order.status !== "PENDING") {
            throw new Error("Invalid order status");
        }

        const success = await this.paymentGateway.charge(
            order.totalAmount,
            cardDetails
        );

        if (success) {
            order.status = "PAID";

            await this.orderRepository.save(order);

            return true;
        }

        return false;
    }
}