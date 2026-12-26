export interface IShippingStrategy {
    calculateFee(distance: number, weight: number): number;
}