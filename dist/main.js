import { fetchProducts } from "./services/apiService.js";
import { calculateTax } from "./utils/taxCalculator.js";
async function main() {
    const products = await fetchProducts("https://dummyjson.com/products?limit=5");
    for (const product of products) {
        product.displayDetails();
        console.log("Tax: $" + calculateTax(product.price, product.category).toFixed(2));
        console.log("---");
    }
    // wrong address to trigger error handling
    await fetchProducts("https://dummyjson.com/wrong-address");
}
main();
//# sourceMappingURL=main.js.map