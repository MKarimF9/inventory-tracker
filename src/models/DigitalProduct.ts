import Product from "./Product.js";

// Create the DigitalProduct Subclass:

//     Inside src/models/DigitalProduct.ts, create a DigitalProduct class that extends Product.
//         Add a fileSize property (number) for digital products.
//         Override the getPriceWithTax() method to calculate a final price with no tax, since the digital products do not require tax.
//         Use a getter method to return the formatted file size in megabytes.



export class DigitalProduct extends Product {
    fileSize: number;

    constructor(name: string, price: number,sku: string, fileSize: number) {
    super(name, price, sku);
    this.fileSize = fileSize;
    }

     getPriceWithTax(): number {
        return  this.price 
    }
    get FileSize(): string {
        return `${this.fileSize} MB`;
}

}