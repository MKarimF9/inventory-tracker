import Product from "./Product.js";
// Create the DigitalProduct Subclass:
//     Inside src/models/DigitalProduct.ts, create a DigitalProduct class that extends Product.
//         Add a fileSize property (number) for digital products.
//         Override the getPriceWithTax() method to calculate a final price with no tax, since the digital products do not require tax.
//         Use a getter method to return the formatted file size in megabytes.
export class DigitalProduct extends Product {
    fileSize;
    constructor(name, price, sku, fileSize) {
        super(name, price, sku);
        this.fileSize = fileSize;
    }
    getPriceWithTax() {
        return this.price;
    }
    get FileSize() {
        return `${this.fileSize} MB`;
    }
}
//# sourceMappingURL=DigitalProduct.js.map