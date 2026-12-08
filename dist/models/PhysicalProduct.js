// Create the PhysicalProduct Subclass:
//     Inside src/models/PhysicalProduct.ts, create a PhysicalProduct class that extends Product.
//         Add a weight property (number) for physical products.
//         Override the getPriceWithTax() method to calculate a final price that includes a 10% tax rate.
//         Use a getter method to return the formatted weight in kilograms (e.g. “2.5 kg”).
import Product from './Product.js';
const TAX_RATE = 0.10;
export class PhysicalProduct extends Product {
    weight;
    constructor(name, price, weight = 0, sku) {
        super(name, price, sku);
        this.weight = weight;
    }
    getPriceWithTax() {
        return this.price * (1 + TAX_RATE);
    }
    get Weight() {
        return `${this.weight} kg`;
    }
}
//# sourceMappingURL=PhysicalProduct.js.map