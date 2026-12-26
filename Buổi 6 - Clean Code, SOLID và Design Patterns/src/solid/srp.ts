class OrderCalculator {
    calculateTotal(price: number, quantity: number): number {
        return price * quantity;
    }
}

class OrderRepository {
    save(total: number): void {
        console.log(`Order saved: ${total} VND`);
    }
}

class EmailService {
    send(email: string, total: number): void {
        console.log(`Email sent to ${email}: ${total} VND`);
    }
}

const calculator = new OrderCalculator();
const repository = new OrderRepository();
const emailService = new EmailService();

const total = calculator.calculateTotal(150000, 2);

repository.save(total);
emailService.send("customer@example.com", total);

export {};