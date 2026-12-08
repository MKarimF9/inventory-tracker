// Create the PhysicalProduct Subclass:

//     Inside src/models/PhysicalProduct.ts, create a PhysicalProduct class that extends Product.
//         Add a weight property (number) for physical products.
//         Override the getPriceWithTax() method to calculate a final price that includes a 10% tax rate.
//         Use a getter method to return the formatted weight in kilograms (e.g. “2.5 kg”).

import Product from './Product.js'


const TAX_RATE = 0.10
export class PhysicalProduct extends Product {
    weight : number;

    constructor(name: string, price: number, weight: number = 0, sku: string){
        super(name, price, sku);
        this.weight = weight
    }

    getPriceWithTax(): number {
        return   this.price * (1 + TAX_RATE)
    }

    get Weight(): string {
        return `${this.weight} kg`;
}

}




