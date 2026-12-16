import { calculateDiscount } from "../utils/discountCalculator.js";
export class Product {
    title;
    category;
    price;
    discountPercentage;
    constructor(title, category, price, discountPercentage) {
        this.title = title;
        this.category = category;
        this.price = price;
        this.discountPercentage = discountPercentage;
    }
    getPriceWithDiscount() {
        return this.price - calculateDiscount(this.price, this.discountPercentage);
    }
    displayDetails() {
        console.log(this.title);
        console.log("Category:", this.category);
        console.log("Price: $" + this.price.toFixed(2));
        console.log("Sale price: $" + this.getPriceWithDiscount().toFixed(2));
    }
}
//# sourceMappingURL=Product.js.map