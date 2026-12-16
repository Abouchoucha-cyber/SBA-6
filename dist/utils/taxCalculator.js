export function calculateTax(price, category) {
    if (category === "groceries") {
        return price * 0.03;
    }
    return price * 0.0475;
}
//# sourceMappingURL=taxCalculator.js.map