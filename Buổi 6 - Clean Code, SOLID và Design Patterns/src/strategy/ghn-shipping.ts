import { IShippingStrategy } from "./shipping-strategy";

const BASE_FEE = 15000;
const DISTANCE_RATE = 2000;
const WEIGHT_RATE = 5000;

export class GHNShipping implements IShippingStrategy {
    calculateFee(distance: number, weight: number): number {
        return BASE_FEE
            + distance * DISTANCE_RATE
            + weight * WEIGHT_RATE;
    }
}