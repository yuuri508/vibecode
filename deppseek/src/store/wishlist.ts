import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WishlistStore {
  ids: string[]
  toggle: (productId: string) => boolean
  remove: (productId: string) => void
  clear: () => void
  has: (productId: string) => boolean
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (productId) => {
        const isSaved = get().ids.includes(productId)
        set((state) => ({
          ids: isSaved
            ? state.ids.filter((id) => id !== productId)
            : [productId, ...state.ids],
        }))
        return !isSaved
      },
      remove: (productId) =>
        set((state) => ({ ids: state.ids.filter((id) => id !== productId) })),
      clear: () => set({ ids: [] }),
      has: (productId) => get().ids.includes(productId),
    }),
    {
      name: 'chronos-wishlist',
      version: 1,
      partialize: (state) => ({ ids: state.ids }),
    },
  ),
)
