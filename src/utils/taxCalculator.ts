


import Product from "../models/Product.js"
const TAX_RATE = 0.10

export function calculateTax(product: Product): number {
    return  product.price * (1 + TAX_RATE)
}