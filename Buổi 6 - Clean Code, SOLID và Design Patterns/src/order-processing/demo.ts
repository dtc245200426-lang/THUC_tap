import { Order } from "./order";
import { OrderValidator } from "./order-validator";
import { OrderCalculator } from "./order-calculator";
import {
    MySQLOrderRepository,
    InMemoryOrderRepository
} from "./order-repository";
import { SMTPEmailService } from "./email-service";
import { OrderProcessor } from "./order-processor";

const validator = new OrderValidator();
const calculator = new OrderCalculator();
const repository = new MySQLOrderRepository();
const emailService = new SMTPEmailService();

const processor = new OrderProcessor(
    validator,
    calculator,
    repository,
    emailService
);

const order: Order = {
    id: 1,
    userEmail: "customer@example.com",
    items: [
        {
            productName: "Keyboard",
            price: 350000,
            quantity: 2
        },
        {
            productName: "Mouse",
            price: 150000,
            quantity: 1
        }
    ],
    totalPrice: 0
};

console.log("=== ORDER PROCESSING ===");

processor.process(order);

console.log(`Total price: ${order.totalPrice} VND`);

console.log("\n=== DEPENDENCY INJECTION ===");

const memoryRepository = new InMemoryOrderRepository();

const alternativeProcessor = new OrderProcessor(
    validator,
    calculator,
    memoryRepository,
    emailService
);

alternativeProcessor.process({
    ...order,
    id: 2
});

console.log(
    `Stored orders: ${memoryRepository.findAll().length}`
);

console.log("\n=== VALIDATION ===");

try {
    processor.process({
        id: 3,
        userEmail: "customer@example.com",
        items: [],
        totalPrice: 0
    });
} catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}