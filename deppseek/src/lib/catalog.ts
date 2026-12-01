import type {
  CartItem,
  PriceBand,
  Product,
  SortOption,
} from '../types'
import { getProductById, products } from '../data/products'
import { normalizeSearch } from './utils'

export interface CatalogFilters {
  query: string
  brands: string[]
  priceBand: PriceBand
  type: string
  sort: SortOption
  collection?: string
}

export interface CartLineView {
  item: CartItem
  product: Product
  lineTotal: number
}

export function getCartLines(items: CartItem[]): CartLineView[] {
  return items.flatMap((item) => {
    const product = getProductById(item.productId)
    if (!product) return []
    return [{ item, product, lineTotal: product.price * item.quantity }]
  })
}

export function getCartSubtotal(items: CartItem[]): number {
  return getCartLines(items).reduce((total, line) => total + line.lineTotal, 0)
}

export function getCartCount(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0)
}

export function isInPriceBand(price: number, band: PriceBand): boolean {
  if (band === 'under-100') return price < 100_000_000
  if (band === '100-200') return price >= 100_000_000 && price < 200_000_000
  if (band === 'over-200') return price >= 200_000_000
  return true
}

export function filterAndSortProducts(
  source: Product[],
  filters: CatalogFilters,
): Product[] {
  const needle = normalizeSearch(filters.query)
  const result = source.filter((product) => {
    if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
      return false
    }
    if (!isInPriceBand(product.price, filters.priceBand)) {
      return false
    }
    if (filters.type !== 'all' && product.type !== filters.type) {
      return false
    }
    if (
      filters.collection &&
      filters.collection !== 'all' &&
      !product.collections.includes(filters.collection as Product['collections'][number])
    ) {
      return false
    }
    if (needle.length > 0) {
      const haystack = normalizeSearch(
        [product.name, product.brand, product.type, product.shortDescription].join(' '),
      )
      if (!haystack.includes(needle)) return false
    }
    return true
  })

  return result.sort((a, b) => {
    switch (filters.sort) {
      case 'price-asc':
        return a.price - b.price
      case 'price-desc':
        return b.price - a.price
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      case 'rating':
        return b.rating - a.rating || b.reviewCount - a.reviewCount
      default: {
        const badgeScore = (product: Product) =>
          product.badge === 'Signature' || product.badge === 'Icon' ? 1 : 0
        return badgeScore(b) - badgeScore(a) || b.rating - a.rating
      }
    }
  })
}

export function searchCatalog(query: string, limit = 6): Product[] {
  const needle = normalizeSearch(query)
  if (!needle) return []
  return filterAndSortProducts(products, {
    query,
    brands: [],
    priceBand: 'all',
    type: 'all',
    sort: 'rating',
  }).slice(0, limit)
}
