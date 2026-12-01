import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ShoppingBag, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { getCartCount, getCartLines, getCartSubtotal } from '../../lib/catalog'
import { formatPrice } from '../../lib/utils'
import { useCartStore } from '../../store/cart'
import { useUIStore } from '../../store/ui'
import { ButtonLink } from '../ui/Button'
import { PriceDisplay } from '../ui/PriceDisplay'
import { QuantityStepper } from '../ui/QuantityStepper'
import { SmartImage } from '../ui/SmartImage'

export function CartDrawer() {
  const cartOpen = useUIStore((state) => state.cartOpen)
  const closeCart = useUIStore((state) => state.closeCart)
  const items = useCartStore((state) => state.items)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  const lines = getCartLines(items)
  const count = getCartCount(items)
  const subtotal = getCartSubtotal(items)

  useLockBodyScroll(cartOpen)

  useEffect(() => {
    if (!cartOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [cartOpen, closeCart])

  return createPortal(
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-[1050]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-night/45 backdrop-blur-[3px]"
            onClick={closeCart}
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-canvas shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Your shopping bag"
          >
            <div className="h-[2px] w-full bg-gold/70" />
            <header className="flex items-center justify-between border-b border-line px-5 py-5 sm:px-7">
              <div>
                <p className="text-[0.55rem] font-medium uppercase tracking-[0.2em] text-muted">
                  Your selection
                </p>
                <h2 className="mt-1 font-serif text-[1.65rem] leading-none text-ink">
                  The bag{' '}
                  <span className="font-sans text-[0.7rem] tracking-normal text-muted">
                    ({count})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center border border-line text-ink transition-colors hover:bg-ink hover:text-canvas"
              >
                <X size={16} strokeWidth={1.4} />
              </button>
            </header>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line text-gold">
                  <ShoppingBag size={24} strokeWidth={1.1} />
                </span>
                <h3 className="mt-6 font-serif text-2xl text-ink">Your bag is empty</h3>
                <p className="mt-3 max-w-[260px] text-[0.82rem] leading-6 text-muted">
                  Exceptional things take time. Begin with the collection.
                </p>
                <ButtonLink
                  to="/collections"
                  variant="outline"
                  size="sm"
                  className="mt-7"
                  onClick={closeCart}
                >
                  Explore the collection
                  <ArrowRight size={13} strokeWidth={1.4} />
                </ButtonLink>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 sm:px-7">
                  <div className="flex items-center gap-2 border-b border-line py-3.5 text-[0.55rem] uppercase tracking-[0.16em] text-muted">
                    <span className="h-1 w-1 rounded-full bg-gold" />
                    Complimentary insured delivery
                  </div>

                  <ul className="divide-y divide-line">
                    {lines.map(({ item, product }) => (
                      <li key={product.id} className="flex gap-4 py-5">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={closeCart}
                          className="block w-[76px] shrink-0"
                          aria-label={`View ${product.name}`}
                        >
                          <span className="block aspect-[4/5] overflow-hidden bg-stone">
                            <SmartImage
                              src={product.images[0]}
                              alt={product.name}
                              sizes="76px"
                            />
                          </span>
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-[0.52rem] font-medium uppercase tracking-[0.16em] text-muted">
                                {product.brand}
                              </p>
                              <Link
                                to={`/product/${product.slug}`}
                                onClick={closeCart}
                                className="mt-0.5 block font-serif text-[1.1rem] leading-tight text-ink transition-colors hover:text-gold-deep"
                              >
                                {product.name}
                              </Link>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(product.id)}
                              aria-label={`Remove ${product.name} from bag`}
                              className="-mr-1 -mt-1 flex h-7 w-7 shrink-0 items-center justify-center text-muted transition-colors hover:text-danger"
                            >
                              <X size={13} strokeWidth={1.4} />
                            </button>
                          </div>
                          <PriceDisplay
                            price={product.price}
                            compareAtPrice={product.compareAtPrice}
                            size="sm"
                            className="mt-2"
                          />
                          <div className="mt-auto flex items-end justify-between pt-3">
                            <QuantityStepper
                              value={item.quantity}
                              max={product.stock}
                              onChange={(value) => updateQuantity(product.id, value)}
                              compact
                              label={`Quantity for ${product.name}`}
                            />
                            <span className="price-tabular text-[0.72rem] text-muted">
                              {formatPrice(product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <p className="border-t border-line py-4 text-[0.7rem] leading-5 text-muted">
                    Gift wrapping and a handwritten note can be added at checkout.
                  </p>
                </div>

                <footer className="border-t border-line bg-cream/60 px-5 py-5 sm:px-7 sm:py-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[0.62rem] font-medium uppercase tracking-[0.17em] text-muted">
                      Subtotal
                    </span>
                    <span className="price-tabular font-serif text-[1.5rem] leading-none text-ink">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <p className="mt-2 text-right text-[0.62rem] text-muted">
                    Taxes included · Shipping complimentary
                  </p>
                  <div className="mt-5 grid gap-2">
                    <ButtonLink
                      to="/checkout"
                      onClick={closeCart}
                      className="w-full"
                      size="md"
                    >
                      Checkout
                      <ArrowRight size={14} strokeWidth={1.4} />
                    </ButtonLink>
                    <ButtonLink
                      to="/cart"
                      variant="outline"
                      onClick={closeCart}
                      className="w-full"
                      size="md"
                    >
                      View bag
                    </ButtonLink>
                  </div>
                </footer>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
