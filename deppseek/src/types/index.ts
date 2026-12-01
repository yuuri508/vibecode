export type CollectionSlug = 'men' | 'women' | 'luxury' | 'sport' | 'automatic'

export type ProductType =
  | 'Dress'
  | 'Diver'
  | 'Chronograph'
  | 'GMT'
  | 'Jewellery'

export interface ProductSpecs {
  caseMaterial: string
  caseDiameter: string
  caseThickness: string
  movement: string
  powerReserve: string
  waterResistance: string
  crystal: string
  strap: string
  clasp: string
  reference: string
  warranty: string
}

export interface Product {
  id: string
  slug: string
  name: string
  brand: string
  type: ProductType
  price: number
  compareAtPrice?: number
  images: string[]
  collections: CollectionSlug[]
  rating: number
  reviewCount: number
  stock: number
  badge?: string
  createdAt: string
  shortDescription: string
  description: string[]
  highlights: string[]
  specs: ProductSpecs
  story: string
}

export interface CollectionMeta {
  slug: CollectionSlug
  name: string
  shortName: string
  label: string
  image: string
  description: string
  editorial: string
}

export interface Maison {
  name: string
  city: string
  founded: string
  note: string
}

export interface Testimonial {
  quote: string
  name: string
  location: string
  product: string
  rating: number
}

export interface Review {
  title: string
  body: string
  author: string
  location: string
  rating: number
  date: string
}

export interface CartItem {
  productId: string
  quantity: number
}

export interface User {
  name: string
  email: string
}

export interface OrderLine {
  productId: string
  name: string
  brand: string
  image: string
  unitPrice: number
  quantity: number
}

export interface Order {
  id: string
  createdAt: string
  email: string
  customerName: string
  phone: string
  address: string
  city: string
  postalCode: string
  country: string
  items: OrderLine[]
  subtotal: number
  shippingFee: number
  total: number
  paymentMethod: 'cod' | 'bank-transfer'
  status: 'confirmed'
}

export interface InfoSection {
  heading: string
  paragraphs: string[]
}

export interface InfoPageContent {
  slug: string
  title: string
  eyebrow: string
  intro: string
  sections: InfoSection[]
}

export interface ToastData {
  id: string
  title: string
  description?: string
  tone?: 'default' | 'success'
  action?: {
    label: string
    onClick: () => void
  }
}

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating'

export type PriceBand = 'all' | 'under-100' | '100-200' | 'over-200'
