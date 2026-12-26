import { IShippingStrategy } from "./shipping-strategy";

const BASE_FEE = 18000;
const DISTANCE_RATE = 1800;
const WEIGHT_RATE = 4000;

export class VTPShipping implements IShippingStrategy {
    calculateFee(distance: number, weight: number): number {
        return BASE_FEE
            + distance * DISTANCE_RATE
            + weight * WEIGHT_RATE;
    }
}