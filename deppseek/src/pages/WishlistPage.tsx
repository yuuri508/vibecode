import { ArrowRight, Heart, ShoppingBag } from 'lucide-react'
import { getProductById } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { getCartCount } from '../lib/catalog'
import { formatPrice } from '../lib/utils'
import { useCartStore } from '../store/cart'
import { useToastStore } from '../store/toast'
import { useUIStore } from '../store/ui'
import { useWishlistStore } from '../store/wishlist'
import { Button, ButtonLink } from '../components/ui/Button'
import { ProductGrid } from '../components/product/ProductGrid'

export function WishlistPage() {
  useDocumentTitle('Your wishlist')
  const ids = useWishlistStore((state) => state.ids)
  const clearWishlist = useWishlistStore((state) => state.clear)
  const addItem = useCartStore((state) => state.addItem)
  const cartItems = useCartStore((state) => state.items)
  const openCart = useUIStore((state) => state.openCart)
  const addToast = useToastStore((state) => state.addToast)

  const saved = ids.flatMap((id) => {
    const product = getProductById(id)
    return product ? [product] : []
  })

  const addAllToBag = () => {
    let added = 0
    saved.forEach((product) => {
      const result = addItem(product.id, 1)
      added += result.added
    })

    if (added > 0) {
      addToast({
        title: `${added} ${added === 1 ? 'piece' : 'pieces'} added to your bag`,
        description: 'You can adjust quantities in the bag.',
        tone: 'success',
        action: { label: 'View bag', onClick: openCart },
      })
      return
    }

    addToast({
      title: 'These pieces are already in your bag',
      description: `Your bag holds ${getCartCount(cartItems)} items.`,
      action: { label: 'View bag', onClick: openCart },
    })
  }

  const handleClear = () => {
    clearWishlist()
    addToast({ title: 'Wishlist cleared', description: 'Saved pieces have been removed.' })
  }

  return (
    <div className="pb-16 sm:pb-20 lg:pb-28">
      <div className="border-b border-line bg-cream/50">
        <div className="container-x py-9 sm:py-12">
          <p className="eyebrow">Saved for later</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
            <h1 className="font-serif text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.95] tracking-[-0.025em] text-ink">
              Your <em className="font-light italic text-gold-deep">wishlist.</em>
            </h1>
            <p className="pb-1 text-[0.62rem] uppercase tracking-[0.16em] text-muted">
              {saved.length} {saved.length === 1 ? 'piece' : 'pieces'} saved
            </p>
          </div>
        </div>
      </div>

      <div className="container-x pt-8 sm:pt-10">
        {saved.length === 0 ? (
          <div className="mx-auto flex max-w-xl flex-col items-center border border-line bg-cream/50 px-6 py-16 text-center sm:py-20">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line text-gold-deep">
              <Heart size={24} strokeWidth={1.1} />
            </span>
            <h2 className="mt-6 font-serif text-[2.3rem] leading-tight text-ink">
              A list still unwritten.
            </h2>
            <p className="mt-3 max-w-sm text-[0.86rem] leading-6 text-muted">
              Tap the heart on any piece to keep it here. Your wishlist is stored in
              this browser, ready whenever you return.
            </p>
            <ButtonLink to="/collections" className="mt-7">
              Discover the collection
              <ArrowRight size={14} strokeWidth={1.4} />
            </ButtonLink>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
              <div className="flex flex-wrap items-center gap-3">
                <Button type="button" onClick={addAllToBag}>
                  <ShoppingBag size={14} strokeWidth={1.4} />
                  Add all to bag
                </Button>
                <Button type="button" variant="text" onClick={handleClear}>
                  Clear wishlist
                </Button>
              </div>
              <p className="text-[0.62rem] text-muted">
                Saved pieces are kept locally in your browser.
              </p>
            </div>

            <div className="mt-10">
              <ProductGrid products={saved} columns={4} />
            </div>

            <div className="mt-14 border border-line bg-cream/50 px-6 py-8 sm:px-9">
              <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                  <p className="eyebrow">Undecided?</p>
                  <p className="mt-3 font-serif text-[1.7rem] leading-snug text-ink sm:text-[2rem]">
                    Let a watchmaker answer your questions.
                  </p>
                  <p className="mt-2 text-[0.8rem] text-muted">
                    Compare references, discuss sizes or arrange a private viewing.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <ButtonLink to="/collections" variant="outline">
                    Keep browsing
                  </ButtonLink>
                  <ButtonLink to="/contact">
                    Contact us
                    <ArrowRight size={14} strokeWidth={1.4} />
                  </ButtonLink>
                </div>
              </div>
            </div>

            <p className="mt-6 text-[0.65rem] text-muted">
              Prices from {formatPrice(Math.min(...saved.map((product) => product.price)))}.
              All watches include complimentary insured delivery.
            </p>
          </>
        )}
      </div>
    </div>
  )
}
