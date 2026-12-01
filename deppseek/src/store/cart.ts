import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { getProductById } from '../data/products'
import type { CartItem } from '../types'

interface AddResult {
  added: number
  capped: boolean
}

interface CartStore {
  items: CartItem[]
  addItem: (productId: string, quantity?: number) => AddResult
  updateQuantity: (productId: string, quantity: number) => { capped: boolean }
  removeItem: (productId: string) => void
  clearCart: () => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (productId, quantity = 1) => {
        const product = getProductById(productId)
        if (!product || product.stock <= 0 || quantity <= 0) {
          return { added: 0, capped: true }
        }

        const existing = get().items.find((item) => item.productId === productId)
        const currentQuantity = existing?.quantity ?? 0
        const available = Math.max(0, product.stock - currentQuantity)
        const added = Math.min(quantity, available)

        if (added <= 0) {
          return { added: 0, capped: true }
        }

        set((state) => {
          const hasItem = state.items.some((item) => item.productId === productId)
          return {
            items: hasItem
              ? state.items.map((item) =>
                  item.productId === productId
                    ? { ...item, quantity: item.quantity + added }
                    : item,
                )
              : [...state.items, { productId, quantity: added }],
          }
        })

        return { added, capped: added < quantity }
      },

      updateQuantity: (productId, quantity) => {
        const product = getProductById(productId)
        if (!product) return { capped: false }

        const clamped = Math.min(Math.max(1, quantity), product.stock)
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId ? { ...item, quantity: clamped } : item,
          ),
        }))
        return { capped: clamped !== quantity }
      },

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'chronos-cart',
      version: 1,
      partialize: (state) => ({ items: state.items }),
    },
  ),
)
