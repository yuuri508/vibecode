import { products } from '../data/products'
import type { Product } from '../types'

let cachedProducts: Product[] | null = null
let inflight: Promise<Product[]> | null = null

/**
 * Mimics a lightweight catalogue request so the interface can exercise
 * real loading states. Results are cached for the rest of the session.
 */
export function fetchProducts(delay = 480): Promise<Product[]> {
  if (cachedProducts) return Promise.resolve(cachedProducts)
  if (inflight) return inflight

  inflight = new Promise<Product[]>((resolve) => {
    window.setTimeout(() => {
      cachedProducts = products
      inflight = null
      resolve(products)
    }, delay)
  })

  return inflight
}
