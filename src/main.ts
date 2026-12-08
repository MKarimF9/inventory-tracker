



import {PhysicalProduct} from './models/PhysicalProduct.js'
import {DigitalProduct} from './models/DigitalProduct.js'
import Product from './models/Product.js';
import { calculateTax } from './utils/taxCalculator.js';
const prodArray: Product[] = []

const physicalproduct_1 = new PhysicalProduct('book1', 10, 10, 'sku_number');
const digitalproduct_1 = new DigitalProduct('digital book', 20, 'new sku number 1213', 2.5)


prodArray.push(physicalproduct_1, digitalproduct_1)
for (let prod of prodArray){
    console.log(prod.displayDetails())
    console.log(prod.getPriceWithTax())
    console.log(calculateTax(prod))
}
