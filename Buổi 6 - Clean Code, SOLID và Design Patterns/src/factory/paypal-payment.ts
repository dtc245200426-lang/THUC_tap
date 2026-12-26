import { Payment } from "./payment";

export class PaypalPayment implements Payment {
    pay(amount: number): void {
        console.log(`PayPal payment: ${amount} VND`);
    }
}