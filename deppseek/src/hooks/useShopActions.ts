import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cart'
import { useToastStore } from '../store/toast'
import { useUIStore } from '../store/ui'
import { useWishlistStore } from '../store/wishlist'
import type { Product } from '../types'

export function useShopActions() {
  const navigate = useNavigate()
  const addItem = useCartStore((state) => state.addItem)
  const toggleWishlistItem = useWishlistStore((state) => state.toggle)
  const addToast = useToastStore((state) => state.addToast)
  const openCart = useUIStore((state) => state.openCart)

  const addToBag = (product: Product, quantity = 1) => {
    const result = addItem(product.id, quantity)

    if (result.added === 0) {
      addToast({
        title: 'All available pieces are in your bag',
        description: `Only ${product.stock} ${product.name} available at this time.`,
      })
      return
    }

    const capped = result.capped
    addToast({
      title: `${product.name} added to bag`,
      description: capped
        ? `Quantity limited to the ${product.stock} pieces in stock.`
        : `${result.added} ${result.added === 1 ? 'piece' : 'pieces'} · ${product.brand}`,
      tone: 'success',
      action: { label: 'View bag', onClick: openCart },
    })
  }

  const toggleWishlist = (product: Product) => {
    const saved = toggleWishlistItem(product.id)
    addToast({
      title: saved ? 'Saved to your wishlist' : 'Removed from wishlist',
      description: product.name,
      action: saved
        ? { label: 'View wishlist', onClick: () => navigate('/wishlist') }
        : undefined,
    })
  }

  return { addToBag, toggleWishlist }
}
