import { Product } from "../models/Product.js";
import { ApiError, handleError } from "../utils/errorHandler.js";
export async function fetchProducts(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new ApiError("Request failed with status " + response.status);
        }
        const data = await response.json();
        const products = [];
        for (const item of data.products) {
            products.push(new Product(item.title, item.category, item.price, item.discountPercentage));
        }
        return products;
    }
    catch (error) {
        handleError(error);
        return [];
    }
}
//# sourceMappingURL=apiService.js.map