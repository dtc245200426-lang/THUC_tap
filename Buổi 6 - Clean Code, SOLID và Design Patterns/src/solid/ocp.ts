interface PaymentMethod {
    pay(amount: number): void;
}

class CashPayment implements PaymentMethod {
    pay(amount: number): void {
        console.log(`Cash payment: ${amount} VND`);
    }
}

class MomoPayment implements PaymentMethod {
    pay(amount: number): void {
        console.log(`MoMo payment: ${amount} VND`);
    }
}

class BankPayment implements PaymentMethod {
    pay(amount: number): void {
        console.log(`Bank payment: ${amount} VND`);
    }
}

class PaymentService {
    processPayment(
        method: PaymentMethod,
        amount: number
    ): void {
        method.pay(amount);
    }
}

const paymentService = new PaymentService();

paymentService.processPayment(new CashPayment(), 200000);
paymentService.processPayment(new MomoPayment(), 300000);
paymentService.processPayment(new BankPayment(), 500000);

export {};