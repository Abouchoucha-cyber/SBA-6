import { calculateDiscount } from "../utils/discountCalculator.js";

export class Product {
  title: string;
  category: string;
  price: number;
  discountPercentage: number;

  constructor(title: string, category: string, price: number, discountPercentage: number) {
    this.title = title;
    this.category = category;
    this.price = price;
    this.discountPercentage = discountPercentage;
  }

  getPriceWithDiscount(): number {
    return this.price - calculateDiscount(this.price, this.discountPercentage);
  }

  displayDetails(): void {
    console.log(this.title);
    console.log("Category:", this.category);
    console.log("Price: $" + this.price.toFixed(2));
    console.log("Sale price: $" + this.getPriceWithDiscount().toFixed(2));
  }
}