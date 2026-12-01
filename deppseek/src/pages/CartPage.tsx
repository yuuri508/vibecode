import { ArrowLeft, ArrowRight, Lock, ShoppingBag, Trash2, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { getCartLines, getCartSubtotal } from '../lib/catalog'
import { formatPrice } from '../lib/utils'
import { useCartStore } from '../store/cart'
import { ButtonLink } from '../components/ui/Button'
import { PriceDisplay } from '../components/ui/PriceDisplay'
import { QuantityStepper } from '../components/ui/QuantityStepper'
import { SmartImage } from '../components/ui/SmartImage'

export function CartPage() {
  useDocumentTitle('Your bag')
  const items = useCartStore((state) => state.items)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  const lines = getCartLines(items)
  const subtotal = getCartSubtotal(items)

  return (
    <div className="pb-16 sm:pb-20 lg:pb-28">
      <div className="border-b border-line bg-cream/50">
        <div className="container-x py-9 sm:py-12">
          <p className="eyebrow">The selection</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h1 className="font-serif text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.95] tracking-[-0.025em] text-ink">
              Your <em className="font-light italic text-gold-deep">bag.</em>
            </h1>
            <p className="pb-1 text-[0.62rem] uppercase tracking-[0.16em] text-muted">
              {lines.length} {lines.length === 1 ? 'piece' : 'pieces'} reserved
            </p>
          </div>
        </div>
      </div>

      <div className="container-x pt-8 sm:pt-10">
        {lines.length === 0 ? (
          <div className="mx-auto flex max-w-xl flex-col items-center border border-line bg-cream/50 px-6 py-16 text-center sm:py-20">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line text-gold-deep">
              <ShoppingBag size={24} strokeWidth={1.1} />
            </span>
            <h2 className="mt-6 font-serif text-[2.3rem] leading-tight text-ink">
              Nothing here yet.
            </h2>
            <p className="mt-3 max-w-sm text-[0.86rem] leading-6 text-muted">
              Your bag is waiting for its first piece. Begin with the collection —
              or revisit the watches you have saved.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-2.5">
              <ButtonLink to="/collections">
                Explore the collection
                <ArrowRight size={14} strokeWidth={1.4} />
              </ButtonLink>
              <ButtonLink to="/wishlist" variant="outline">
                View wishlist
              </ButtonLink>
            </div>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-8">
              <div className="hidden grid-cols-[1fr_auto_auto] items-center gap-8 border-b border-line pb-3 text-[0.55rem] font-medium uppercase tracking-[0.18em] text-muted md:grid">
                <span>Piece</span>
                <span className="text-center">Quantity</span>
                <span className="min-w-[100px] text-right">Total</span>
              </div>

              <ul className="divide-y divide-line">
                {lines.map(({ item, product, lineTotal }) => (
                  <li
                    key={product.id}
                    className="grid gap-5 py-6 sm:grid-cols-[110px_1fr] md:grid-cols-[1fr_auto_auto] md:items-center md:gap-8"
                  >
                    <div className="flex gap-4 sm:block">
                      <Link
                        to={`/product/${product.slug}`}
                        className="block w-[92px] shrink-0 sm:w-full"
                        aria-label={`View ${product.name}`}
                      >
                        <span className="block aspect-[4/5] overflow-hidden bg-stone">
                          <SmartImage
                            src={product.images[0]}
                            alt={product.name}
                            sizes="110px"
                            className="transition-transform duration-700 hover:scale-[1.04]"
                          />
                        </span>
                      </Link>
                      <div className="min-w-0 flex-1 sm:hidden">
                        <CartLineCopy product={product} />
                        <div className="mt-2 md:hidden">
                          <span className="price-tabular text-[0.78rem] text-ink">
                            {formatPrice(lineTotal)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="hidden min-w-0 sm:block">
                      <CartLineCopy product={product} />
                    </div>

                    <div className="flex items-center justify-between gap-4 md:justify-center">
                      <QuantityStepper
                        value={item.quantity}
                        max={product.stock}
                        onChange={(value) => updateQuantity(product.id, value)}
                        compact
                        label={`Quantity for ${product.name}`}
                      />
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name} from bag`}
                        className="inline-flex items-center gap-1.5 text-[0.55rem] font-medium uppercase tracking-[0.12em] text-muted transition-colors hover:text-danger md:hidden"
                      >
                        <Trash2 size={12} strokeWidth={1.4} />
                        Remove
                      </button>
                    </div>

                    <div className="hidden min-w-[100px] items-center justify-end gap-4 md:flex">
                      <div className="text-right">
                        <span className="price-tabular block text-[0.84rem] text-ink">
                          {formatPrice(lineTotal)}
                        </span>
                        <PriceDisplay
                          price={product.price}
                          compareAtPrice={product.compareAtPrice}
                          size="sm"
                          className="mt-1 justify-end opacity-60"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name} from bag`}
                        className="flex h-8 w-8 items-center justify-center border border-transparent text-muted transition-colors hover:border-line hover:text-danger"
                      >
                        <Trash2 size={14} strokeWidth={1.3} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <Link to="/collections" className="link-underline">
                  <ArrowLeft size={13} strokeWidth={1.4} />
                  Continue shopping
                </Link>
                <p className="text-[0.65rem] text-muted">
                  Gift wrapping and a handwritten note can be added at checkout.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-line bg-cream/60 p-6 sm:p-7 lg:sticky lg:top-[108px]">
                <h2 className="font-serif text-[1.8rem] leading-none text-ink">
                  Order summary
                </h2>

                <dl className="mt-6 space-y-3 border-b border-line pb-5 text-[0.78rem]">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-muted">Subtotal</dt>
                    <dd className="price-tabular text-ink">{formatPrice(subtotal)}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-muted">Insured delivery</dt>
                    <dd className="text-[0.68rem] uppercase tracking-[0.1em] text-success">
                      Complimentary
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-muted">VAT</dt>
                    <dd className="text-[0.68rem] uppercase tracking-[0.1em] text-muted">
                      Included
                    </dd>
                  </div>
                </dl>

                <div className="flex items-baseline justify-between gap-4 pt-5">
                  <span className="text-[0.64rem] font-medium uppercase tracking-[0.16em] text-ink">
                    Total
                  </span>
                  <span className="price-tabular font-serif text-[1.75rem] leading-none text-ink">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <ButtonLink to="/checkout" size="lg" className="mt-6 w-full">
                  Proceed to checkout
                  <ArrowRight size={15} strokeWidth={1.4} />
                </ButtonLink>

                <div className="mt-5 space-y-2.5 border-t border-line pt-5">
                  <p className="flex items-center gap-2.5 text-[0.68rem] text-muted">
                    <Lock size={12} strokeWidth={1.3} className="text-gold-deep" />
                    Secure checkout · Demonstration store
                  </p>
                  <p className="flex items-center gap-2.5 text-[0.68rem] text-muted">
                    <Truck size={13} strokeWidth={1.3} className="text-gold-deep" />
                    Dispatched in 1–2 business days
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}

function CartLineCopy({
  product,
}: {
  product: { name: string; brand: string; slug: string; type: string }
}) {
  return (
    <>
      <p className="text-[0.52rem] font-medium uppercase tracking-[0.18em] text-gold-deep">
        {product.brand}
      </p>
      <Link
        to={`/product/${product.slug}`}
        className="mt-1 block font-serif text-[1.3rem] leading-tight text-ink transition-colors hover:text-gold-deep"
      >
        {product.name}
      </Link>
      <p className="mt-1 text-[0.62rem] uppercase tracking-[0.1em] text-muted">
        {product.type} · Free delivery
      </p>
    </>
  )
}
