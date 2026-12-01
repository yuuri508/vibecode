export type WatchCategory = 'men' | 'women' | 'luxury' | 'sport' | 'automatic';

export type WatchBrand =
  | 'Rolex'
  | 'Omega'
  | 'Patek Philippe'
  | 'Cartier'
  | 'Jaeger-LeCoultre'
  | 'Audemars Piguet'
  | 'IWC Schaffhausen';

export interface WatchSpecs {
  caseMaterial: string;
  strapMaterial: string;
  movement: string;
  caliber: string;
  powerReserve: string;
  waterResistance: string;
  caseSize: string;
  crystal: string;
}

export interface Watch {
  id: string;
  slug: string;
  name: string;
  reference: string;
  brand: WatchBrand;
  price: number;
  salePrice?: number;
  rating: number;
  reviewCount: number;
  categories: WatchCategory[];
  stock: number;
  isNew?: boolean;
  isFeatured?: boolean;
  shortDescription: string;
  description: string;
  images: string[];
  specs: WatchSpecs;
  releaseYear: number;
}

export interface CollectionMeta {
  id: WatchCategory;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface CartItem {
  watchId: string;
  quantity: number;
}

export interface OrderShippingInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: 'bank_transfer' | 'credit_card' | 'boutique_pickup';
  note?: string;
}

export interface OrderItemSnapshot {
  watchId: string;
  name: string;
  brand: WatchBrand;
  image: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItemSnapshot[];
  subtotal: number;
  shippingFee: number;
  total: number;
  shipping: OrderShippingInfo;
  status: 'Confirmed' | 'Processing';
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  watchName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info' | 'warning';
}

export type SortOption = 'featured' | 'newest' | 'price_asc' | 'price_desc';

export type PriceRangeOption = 'all' | 'under_250' | '250_500' | '500_1000' | 'over_1000';
