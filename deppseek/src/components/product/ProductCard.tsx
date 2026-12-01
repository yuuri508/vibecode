import { Heart, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'
import { useShopActions } from '../../hooks/useShopActions'
import { useWishlistStore } from '../../store/wishlist'
import type { Product } from '../../types'
import { PriceDisplay } from '../ui/PriceDisplay'
import { SmartImage } from '../ui/SmartImage'
import { Stars } from '../ui/Stars'

interface ProductCardProps {
  product: Product
  priority?: boolean
  className?: string
}

export function ProductCard({ product, priority = false, className }: ProductCardProps) {
  const { addToBag, toggleWishlist } = useShopActions()
  const isWishlisted = useWishlistStore((state) => state.ids.includes(product.id))

  return (
    <article className={cn('group flex flex-col', className)}>
      <div className="relative aspect-[4/5] overflow-hidden bg-stone">
        <Link
          to={`/product/${product.slug}`}
          aria-label={`View ${product.name} by ${product.brand}`}
          className="block h-full w-full overflow-hidden"
        >
          <SmartImage
            src={product.images[0]}
            alt={`${product.brand} ${product.name} watch`}
            loading="eager"
            fetchPriority={priority ? 'high' : 'auto'}
            className="transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </Link>

        {product.badge && (
          <span className="pointer-events-none absolute left-3 top-3 border border-ink/10 bg-canvas/90 px-2.5 py-1.5 text-[0.52rem] font-medium uppercase tracking-[0.16em] text-ink backdrop-blur">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          className={cn(
            'absolute right-3 top-3 flex h-9 w-9 items-center justify-center border backdrop-blur transition-all duration-300',
            isWishlisted
              ? 'border-gold bg-gold text-ink'
              : 'border-ink/10 bg-canvas/85 text-ink hover:border-ink/40 hover:bg-canvas',
          )}
        >
          <Heart
            size={14}
            strokeWidth={1.5}
            fill={isWishlisted ? 'currentColor' : 'none'}
          />
        </button>

        <Link
          to={`/product/${product.slug}`}
          className="absolute bottom-0 left-0 right-0 hidden translate-y-3 items-center justify-center bg-canvas/95 py-3.5 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-ink opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:flex"
        >
          View piece
        </Link>
      </div>

      <div className="flex flex-1 flex-col pt-4 sm:pt-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[0.58rem] font-medium uppercase tracking-[0.19em] text-muted">
            {product.brand} <span className="mx-1 text-line">/</span> {product.type}
          </p>
          <div className="flex items-center gap-1.5">
            <Stars rating={product.rating} size={10} />
            <span className="text-[0.58rem] tabular-nums text-muted/70">
              {product.rating}
            </span>
          </div>
        </div>

        <h3 className="mt-2 font-serif text-[1.32rem] leading-tight tracking-[-0.01em] text-ink sm:text-[1.45rem]">
          <Link
            to={`/product/${product.slug}`}
            className="transition-colors duration-300 hover:text-gold-deep"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-3 flex flex-1 items-end justify-between gap-3 border-t border-line/80 pt-3">
          <PriceDisplay
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            size="md"
          />
          <button
            type="button"
            onClick={() => addToBag(product)}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex shrink-0 items-center gap-1.5 pb-0.5 text-[0.58rem] font-medium uppercase tracking-[0.13em] text-ink transition-colors duration-300 hover:text-gold-deep"
          >
            <Plus size={12} strokeWidth={1.4} aria-hidden="true" />
            Add to cart
          </button>
        </div>
      </div>
    </article>
  )
}
