import { Payment } from "./payment";
import { MomoPayment } from "./momo-payment";
import { PaypalPayment } from "./paypal-payment";

export class PaymentFactory {
    static createPayment(type: string): Payment {
        switch (type.toUpperCase()) {
            case "MOMO":
                return new MomoPayment();

            case "PAYPAL":
                return new PaypalPayment();

            default:
                throw new Error(
                    `Unsupported payment method: ${type}`
                );
        }
    }
}