import { PaymentFactory } from "./payment-factory";

console.log("=== FACTORY PATTERN ===");

const momoPayment = PaymentFactory.createPayment("MOMO");
momoPayment.pay(250000);

const paypalPayment = PaymentFactory.createPayment("PAYPAL");
paypalPayment.pay(500000);

console.log("\n=== VALIDATION ===");

try {
    PaymentFactory.createPayment("UNKNOWN");
} catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}