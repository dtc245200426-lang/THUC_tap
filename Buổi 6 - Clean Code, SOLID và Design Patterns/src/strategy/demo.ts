import { GHNShipping } from "./ghn-shipping";
import { VTPShipping } from "./vtp-shipping";
import { GrabExpressShipping } from "./grab-express-shipping";
import { JTExpressShipping } from "./jt-express-shipping";
import { ShippingFeeCalculator } from "./shipping-fee-calculator";

const distance = 10;
const weight = 2;

const calculator = new ShippingFeeCalculator(
    new GHNShipping()
);

console.log("=== SHIPPING FEE CALCULATOR ===");
console.log(`Distance: ${distance} km`);
console.log(`Weight: ${weight} kg`);

console.log(
    `GHN: ${calculator.calculateFee(distance, weight)} VND`
);

calculator.setStrategy(new VTPShipping());

console.log(
    `Viettel Post: ${calculator.calculateFee(distance, weight)} VND`
);

calculator.setStrategy(new GrabExpressShipping());

console.log(
    `GrabExpress: ${calculator.calculateFee(distance, weight)} VND`
);

console.log("\n=== NEW SHIPPING PARTNER ===");

calculator.setStrategy(new JTExpressShipping());

console.log(
    `J&T Express: ${calculator.calculateFee(distance, weight)} VND`
);

console.log("\n=== VALIDATION ===");

try {
    calculator.calculateFee(-1, weight);
} catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}