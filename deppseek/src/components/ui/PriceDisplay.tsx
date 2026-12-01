import { cn, discountPercent, formatPrice } from '../../lib/utils'

interface PriceDisplayProps {
  price: number
  compareAtPrice?: number
  size?: 'sm' | 'md' | 'lg'
  tone?: 'dark' | 'light'
  className?: string
}

export function PriceDisplay({
  price,
  compareAtPrice,
  size = 'md',
  tone = 'dark',
  className,
}: PriceDisplayProps) {
  const discount = discountPercent(price, compareAtPrice)
  const priceSize =
    size === 'lg' ? 'text-[1.35rem]' : size === 'sm' ? 'text-[0.8rem]' : 'text-[0.92rem]'

  return (
    <div className={cn('flex flex-wrap items-baseline gap-x-2.5 gap-y-1', className)}>
      <span
        className={cn(
          'price-tabular font-sans font-medium',
          priceSize,
          tone === 'light' ? 'text-cream' : 'text-ink',
          discount && 'text-gold-deep',
        )}
      >
        {formatPrice(price)}
      </span>
      {compareAtPrice && discount && (
        <span
          className={cn(
            'price-tabular text-[0.75rem] line-through',
            tone === 'light' ? 'text-cream/40' : 'text-muted/65',
          )}
        >
          {formatPrice(compareAtPrice)}
        </span>
      )}
      {compareAtPrice && discount && (
        <span className="bg-gold/15 px-1.5 py-0.5 text-[0.55rem] font-medium uppercase tracking-[0.1em] text-gold-deep">
          −{discount}%
        </span>
      )}
    </div>
  )
}
