import Product from './Product.js';
export declare class PhysicalProduct extends Product {
    weight: number;
    constructor(name: string, price: number, weight: number | undefined, sku: string);
    getPriceWithTax(): number;
    get Weight(): string;
}
//# sourceMappingURL=PhysicalProduct.d.ts.map