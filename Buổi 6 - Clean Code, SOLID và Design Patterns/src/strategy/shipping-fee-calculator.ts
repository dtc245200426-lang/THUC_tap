import { IShippingStrategy } from "./shipping-strategy";

export class ShippingFeeCalculator {
    constructor(
        private strategy: IShippingStrategy
    ) {}

    setStrategy(strategy: IShippingStrategy): void {
        this.strategy = strategy;
    }

    calculateFee(distance: number, weight: number): number {
        if (!Number.isFinite(distance) || distance <= 0) {
            throw new Error("Invalid shipping distance");
        }

        if (!Number.isFinite(weight) || weight <= 0) {
            throw new Error("Invalid package weight");
        }

        return this.strategy.calculateFee(distance, weight);
    }
}