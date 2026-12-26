import { IShippingStrategy } from "./shipping-strategy";

const BASE_FEE = 16000;
const DISTANCE_RATE = 1900;
const WEIGHT_RATE = 4500;

export class JTExpressShipping implements IShippingStrategy {
    calculateFee(distance: number, weight: number): number {
        return BASE_FEE
            + distance * DISTANCE_RATE
            + weight * WEIGHT_RATE;
    }
}