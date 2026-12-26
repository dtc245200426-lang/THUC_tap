import { Order } from "./order";
import { OrderValidator } from "./order-validator";
import { OrderCalculator } from "./order-calculator";
import { IOrderRepository, IEmailService } from "./interfaces";

export class OrderProcessor {
    constructor(
        private readonly validator: OrderValidator,
        private readonly calculator: OrderCalculator,
        private readonly repository: IOrderRepository,
        private readonly emailService: IEmailService
    ) {}

    process(order: Order): Order {
        this.validator.validate(order);

        order.totalPrice = this.calculator.calculateTotal(
            order.items
        );

        this.repository.save(order);

        this.emailService.send(
            order.userEmail,
            "Order Processed",
            `Total: ${order.totalPrice} VND`
        );

        return order;
    }
}