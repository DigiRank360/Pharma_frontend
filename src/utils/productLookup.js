import { products as featuredProducts } from '../data/catalogue.js'
import { allProducts } from '../data/products.js'

const productsById = new Map(
  [...featuredProducts, ...allProducts].map((product) => [String(product.id), product])
)

export function findProductById(id) {
  return productsById.get(String(id))
}
