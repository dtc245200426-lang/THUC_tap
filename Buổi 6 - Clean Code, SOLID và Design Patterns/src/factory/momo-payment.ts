import { Payment } from "./payment";

export class MomoPayment implements Payment {
    pay(amount: number): void {
        console.log(`MoMo payment: ${amount} VND`);
    }
}