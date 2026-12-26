import { IShippingStrategy } from "./shipping-strategy";

const BASE_FEE = 12000;
const DISTANCE_RATE = 3500;
const WEIGHT_RATE = 3000;

export class GrabExpressShipping implements IShippingStrategy {
    calculateFee(distance: number, weight: number): number {
        return BASE_FEE
            + distance * DISTANCE_RATE
            + weight * WEIGHT_RATE;
    }
}