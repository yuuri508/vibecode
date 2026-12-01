import { useEffect, useState } from 'react'
import {
  ArrowRight,
  CalendarClock,
  Check,
  ChevronRight,
  Heart,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getProductBySlug, getRelatedProducts } from '../data/products'
import { maisons, reviewPool } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useShopActions } from '../hooks/useShopActions'
import { cn } from '../lib/utils'
import { useCartStore } from '../store/cart'
import { useWishlistStore } from '../store/wishlist'
import { useToastStore } from '../store/toast'
import type { ProductSpecs } from '../types'
import { Accordion } from '../components/ui/Accordion'
import { Button } from '../components/ui/Button'
import { PriceDisplay } from '../components/ui/PriceDisplay'
import { QuantityStepper } from '../components/ui/QuantityStepper'
import { Reveal } from '../components/ui/Reveal'
import { SmartImage } from '../components/ui/SmartImage'
import { Stars } from '../components/ui/Stars'
import { ProductGallery } from '../components/product/ProductGallery'
import { ProductGrid } from '../components/product/ProductGrid'
import { NotFoundPage } from './NotFoundPage'

const specOrder: { key: keyof ProductSpecs; label: string }[] = [
  { key: 'caseMaterial', label: 'Case' },
  { key: 'caseDiameter', label: 'Diameter' },
  { key: 'caseThickness', label: 'Thickness' },
  { key: 'movement', label: 'Movement' },
  { key: 'powerReserve', label: 'Power reserve' },
  { key: 'waterResistance', label: 'Water resistance' },
  { key: 'crystal', label: 'Crystal' },
  { key: 'strap', label: 'Strap' },
  { key: 'clasp', label: 'Clasp' },
  { key: 'reference', label: 'Reference' },
  { key: 'warranty', label: 'Warranty' },
]

const ratingBars = [
  { stars: 5, percent: 88 },
  { stars: 4, percent: 9 },
  { stars: 3, percent: 2 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 0 },
]

export function ProductDetailPage() {
  const { slug = '' } = useParams()
  const product = getProductBySlug(slug)
  const [quantity, setQuantity] = useState(1)
  const [showAllReviews, setShowAllReviews] = useState(false)
  const { addToBag, toggleWishlist } = useShopActions()
  const addItem = useCartStore((state) => state.addItem)
  const isWishlisted = useWishlistStore((state) =>
    product ? state.ids.includes(product.id) : false,
  )
  const addToast = useToastStore((state) => state.addToast)
  const navigate = useNavigate()

  useDocumentTitle(
    product ? `${product.brand} ${product.name}` : 'Piece not found',
  )

  useEffect(() => {
    setQuantity(1)
    setShowAllReviews(false)
  }, [slug])

  if (!product) return <NotFoundPage />

  const related = getRelatedProducts(product, 4)
  const maison = maisons.find((entry) => entry.name === product.brand)
  const visibleReviews = showAllReviews ? reviewPool : reviewPool.slice(0, 3)

  const handleBuyNow = () => {
    const result = addItem(product.id, quantity)
    if (result.added > 0 || useCartStore.getState().items.length > 0) {
      navigate('/checkout')
      return
    }
    addToast({
      title: 'This piece is not available to order',
      description: 'Please contact our client care team for availability.',
    })
  }

  return (
    <div className="pb-16 sm:pb-20 lg:pb-28">
      <div className="border-b border-line bg-cream/50">
        <div className="container-x flex items-center gap-2 overflow-hidden py-4 text-[0.58rem] uppercase tracking-[0.16em] text-muted">
          <Link to="/" className="shrink-0 transition-colors hover:text-ink">
            Home
          </Link>
          <ChevronRight size={11} strokeWidth={1.4} className="shrink-0" />
          <Link to="/collections" className="shrink-0 transition-colors hover:text-ink">
            Collections
          </Link>
          <ChevronRight size={11} strokeWidth={1.4} className="shrink-0" />
          <Link
            to={`/collections?brand=${encodeURIComponent(product.brand)}`}
            className="hidden shrink-0 transition-colors hover:text-ink sm:inline"
          >
            {product.brand}
          </Link>
          <ChevronRight
            size={11}
            strokeWidth={1.4}
            className="hidden shrink-0 sm:block"
          />
          <span className="truncate text-ink">{product.name}</span>
        </div>
      </div>

      <section className="container-x pt-8 sm:pt-10 lg:pt-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="lg:col-span-7">
            <ProductGallery images={product.images} name={product.name} />
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-[0.56rem] font-medium uppercase tracking-[0.2em]">
              <Link
                to={`/collections?brand=${encodeURIComponent(product.brand)}`}
                className="text-gold-deep transition-colors hover:text-ink"
              >
                {product.brand}
              </Link>
              <span className="h-3 w-px bg-line" aria-hidden="true" />
              <span className="text-muted">{product.type}</span>
              {product.badge && (
                <span className="ml-auto border border-gold/30 bg-gold/10 px-2 py-1 text-[0.5rem] tracking-[0.14em] text-gold-deep">
                  {product.badge}
                </span>
              )}
            </div>

            <h1 className="mt-3 font-serif text-[clamp(2.5rem,4.4vw,3.6rem)] leading-[0.98] tracking-[-0.02em] text-ink">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Stars rating={product.rating} size={13} />
              <span className="text-[0.68rem] text-muted">
                {product.rating.toFixed(1)}
              </span>
              <a
                href="#reviews"
                className="text-[0.6rem] uppercase tracking-[0.12em] text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink"
              >
                {product.reviewCount} client reviews
              </a>
            </div>

            <div className="mt-5 border-t border-line pt-5">
              <PriceDisplay
                price={product.price}
                compareAtPrice={product.compareAtPrice}
                size="lg"
              />
              <p className="mt-1.5 text-[0.6rem] uppercase tracking-[0.12em] text-muted/70">
                Inclusive of VAT · Complimentary delivery
              </p>
            </div>

            <p className="mt-5 text-[0.88rem] leading-7 text-muted">
              {product.shortDescription}
            </p>

            <div className="mt-6 flex items-center justify-between gap-4 border-y border-line py-4">
              <span className="flex items-center gap-2 text-[0.66rem] font-medium uppercase tracking-[0.1em] text-ink">
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    product.stock <= 5 ? 'bg-gold' : 'bg-success',
                  )}
                  aria-hidden="true"
                />
                {product.stock <= 5
                  ? `Only ${product.stock} pieces remaining`
                  : 'In stock · ships in 1–2 days'}
              </span>
              <span className="text-[0.58rem] uppercase tracking-[0.1em] text-muted/70">
                Ref. {product.specs.reference}
              </span>
            </div>

            <div className="mt-6 flex items-stretch gap-2.5">
              <QuantityStepper
                value={quantity}
                max={product.stock}
                onChange={setQuantity}
                label="Quantity"
              />
              <Button
                type="button"
                className="flex-1"
                onClick={() => addToBag(product, quantity)}
                disabled={product.stock === 0}
              >
                Add to cart
                <ShoppingBag size={14} strokeWidth={1.4} />
              </Button>
            </div>

            <div className="mt-2.5 flex items-stretch gap-2.5">
              <Button
                type="button"
                variant="gold"
                className="flex-1"
                onClick={handleBuyNow}
                disabled={product.stock === 0}
              >
                Buy now
                <ArrowRight size={14} strokeWidth={1.4} />
              </Button>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={
                  isWishlisted
                    ? `Remove ${product.name} from wishlist`
                    : `Save ${product.name} to wishlist`
                }
                aria-pressed={isWishlisted}
                title={isWishlisted ? 'Saved to wishlist' : 'Save to wishlist'}
                className={cn(
                  'flex h-12 w-12 shrink-0 items-center justify-center border transition-colors',
                  isWishlisted
                    ? 'border-gold bg-gold text-ink'
                    : 'border-line text-ink hover:border-ink',
                )}
              >
                <Heart
                  size={16}
                  strokeWidth={1.4}
                  fill={isWishlisted ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            <div className="mt-6 grid gap-2.5 border-t border-line pt-5">
              {[
                {
                  icon: Truck,
                  text: 'Complimentary insured delivery across Vietnam',
                },
                { icon: RotateCcw, text: '14-day returns on unworn pieces' },
                { icon: ShieldCheck, text: 'Five-year international warranty' },
                { icon: CalendarClock, text: 'Private viewings in Saigon & Hanoi' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-2.5 text-[0.7rem] text-muted"
                  >
                    <Icon size={14} strokeWidth={1.3} className="shrink-0 text-gold-deep" />
                    {item.text}
                  </div>
                )
              })}
            </div>

            <div className="mt-7 border-t border-line">
              <Accordion title="Details & materials" defaultOpen>
                <div className="space-y-3.5">
                  {product.description.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
                <ul className="mt-4 space-y-2">
                  {product.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <Check
                        size={13}
                        strokeWidth={1.6}
                        className="mt-1 shrink-0 text-gold-deep"
                      />
                      <span className="text-[0.8rem] leading-6 text-ink/75">
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </Accordion>

              <Accordion title="Specifications">
                <dl className="divide-y divide-line/70">
                  {specOrder.map((spec) => (
                    <div
                      key={spec.key}
                      className="flex items-baseline justify-between gap-5 py-2 first:pt-0 last:pb-0"
                    >
                      <dt className="text-[0.66rem] uppercase tracking-[0.1em] text-muted">
                        {spec.label}
                      </dt>
                      <dd className="text-right text-[0.8rem] text-ink/80">
                        {product.specs[spec.key]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Accordion>

              <Accordion title="Delivery & returns">
                <p>
                  Complimentary insured delivery within Vietnam, typically dispatched
                  within 1–2 business days. Every parcel requires an adult signature.
                  Boutique collection in Saigon and Hanoi is available on request.
                </p>
                <p className="mt-3">
                  Unworn pieces may be returned within 14 days in their original
                  packaging. Read our{' '}
                  <Link
                    to="/care/shipping"
                    className="text-ink underline underline-offset-2 hover:text-gold-deep"
                  >
                    shipping policy
                  </Link>{' '}
                  and{' '}
                  <Link
                    to="/care/returns"
                    className="text-ink underline underline-offset-2 hover:text-gold-deep"
                  >
                    returns policy
                  </Link>
                  .
                </p>
              </Accordion>

              <Accordion title="Warranty & servicing">
                <p>
                  Covered by a five-year international mechanical warranty from the
                  date of purchase, with a numbered certificate of authenticity in
                  every presentation case.
                </p>
                <p className="mt-3">
                  Our watchmakers recommend a service every 5–7 years. To arrange one,
                  write to{' '}
                  <a
                    href="mailto:care@chronoswatches.vn"
                    className="text-ink underline underline-offset-2 hover:text-gold-deep"
                  >
                    care@chronoswatches.vn
                  </a>
                  .
                </p>
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16 border-y border-line bg-stone/40 py-16 sm:mt-20 sm:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 top-4 w-full border border-gold/30"
              />
              <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                <SmartImage
                  src={product.images[2]}
                  alt={`${product.brand} ${product.name} detail`}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.08}>
            <p className="eyebrow">The story</p>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.02] tracking-[-0.02em] text-ink">
              An object with
              <br />
              <em className="font-light italic text-gold-deep">a memory.</em>
            </h2>
            <p className="mt-5 text-[0.89rem] leading-7 text-muted">{product.story}</p>
            <div className="mt-7 flex items-center gap-4 border-t border-line pt-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 font-serif text-[1.1rem] italic text-gold-deep">
                {product.brand[0]}
              </span>
              <div>
                <p className="text-[0.66rem] font-medium uppercase tracking-[0.14em] text-ink">
                  {product.brand}
                </p>
                <p className="mt-0.5 text-[0.62rem] text-muted">
                  {maison ? `${maison.city} · established ${maison.founded}` : 'Independent maison'}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x pt-16 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="eyebrow">Technical file</p>
            <h2 className="mt-4 font-serif text-[2.5rem] leading-none text-ink sm:text-[3rem]">
              The details.
            </h2>
            <p className="mt-4 max-w-sm text-[0.84rem] leading-6 text-muted">
              Every measurement is taken from the reference on our bench. The
              movement is regulated in five positions before dispatch.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 border border-line bg-cream/60 px-3 py-2 text-[0.58rem] uppercase tracking-[0.12em] text-muted">
              <ShieldCheck size={13} strokeWidth={1.3} className="text-gold-deep" />
              Reference {product.specs.reference}
            </div>
          </div>

          <dl className="grid border-t border-line sm:grid-cols-2 sm:gap-x-12 lg:col-span-8">
            {specOrder.map((spec) => (
              <div
                key={spec.key}
                className="flex items-baseline justify-between gap-5 border-b border-line py-3.5"
              >
                <dt className="text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                  {spec.label}
                </dt>
                <dd className="text-right text-[0.8rem] text-ink">{product.specs[spec.key]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="reviews" className="container-x scroll-mt-28 pt-16 sm:pt-20 lg:pt-24">
        <div className="border-t border-line pt-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="eyebrow">Client reviews</p>
              <h2 className="mt-4 font-serif text-[2.5rem] leading-none text-ink sm:text-[3rem]">
                From the wrist.
              </h2>
              <div className="mt-6 flex items-end gap-4">
                <span className="font-serif text-[4rem] leading-[0.8] text-ink">
                  {product.rating.toFixed(1)}
                </span>
                <div className="pb-1.5">
                  <Stars rating={product.rating} size={14} />
                  <p className="mt-1.5 text-[0.62rem] text-muted">
                    {product.reviewCount} verified reviews
                  </p>
                </div>
              </div>
              <div className="mt-6 space-y-2">
                {ratingBars.map((bar) => (
                  <div key={bar.stars} className="flex items-center gap-3">
                    <span className="w-3 text-[0.6rem] tabular-nums text-muted">
                      {bar.stars}
                    </span>
                    <span className="h-1 flex-1 bg-stone-deep">
                      <span
                        className="block h-full bg-gold"
                        style={{ width: `${bar.percent}%` }}
                      />
                    </span>
                    <span className="w-8 text-right text-[0.56rem] tabular-nums text-muted/60">
                      {bar.percent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-line">
                {visibleReviews.map((review) => (
                  <article key={review.title} className="border-b border-line py-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <Stars rating={review.rating} size={11} />
                        <h3 className="text-[0.78rem] font-medium uppercase tracking-[0.1em] text-ink">
                          {review.title}
                        </h3>
                      </div>
                      <span className="text-[0.58rem] uppercase tracking-[0.1em] text-muted/60">
                        {review.date}
                      </span>
                    </div>
                    <p className="mt-3 text-[0.84rem] leading-7 text-muted">{review.body}</p>
                    <p className="mt-3 text-[0.6rem] uppercase tracking-[0.12em] text-muted/70">
                      {review.author} · {review.location} ·{' '}
                      <span className="text-gold-deep">Verified client</span>
                    </p>
                  </article>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowAllReviews((current) => !current)}
                className="mt-5 text-[0.6rem] font-medium uppercase tracking-[0.14em] text-ink underline decoration-line underline-offset-4 transition-colors hover:text-gold-deep"
              >
                {showAllReviews ? 'Show fewer reviews' : `Read all ${reviewPool.length} reviews`}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x pt-16 sm:pt-20 lg:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="text-[0.56rem] font-medium uppercase tracking-[0.2em] text-muted">
              Continue the collection
            </p>
            <h2 className="mt-2 font-serif text-[2.2rem] leading-none text-ink sm:text-[2.6rem]">
              You may also consider
            </h2>
          </div>
          <Link to="/collections" className="link-underline">
            View all
            <ArrowRight size={13} strokeWidth={1.4} />
          </Link>
        </div>
        <div className="mt-8">
          <ProductGrid products={related} />
        </div>
      </section>
    </div>
  )
}
