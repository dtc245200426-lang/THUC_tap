export function calculatePremium(
    age: number,
    isSmoker: boolean
): number {
    if (age < 18) {
        throw new Error("Age must be at least 18");
    }

    let basePrice = 100;

    if (age > 50) {
        basePrice += 50;
    }

    if (isSmoker) {
        basePrice *= 1.5;
    }

    return basePrice;
}