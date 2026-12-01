import { cn } from '../../lib/utils'
import type { Product } from '../../types'
import { Reveal } from '../ui/Reveal'
import { ProductCard } from './ProductCard'

interface ProductGridProps {
  products: Product[]
  className?: string
  columns?: 3 | 4
  priorityCount?: number
}

export function ProductGrid({
  products,
  className,
  columns = 4,
  priorityCount = 0,
}: ProductGridProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:gap-x-6 lg:gap-y-16',
        columns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-3 xl:grid-cols-4',
        className,
      )}
    >
      {products.map((product, index) => (
        <Reveal key={product.id} delay={Math.min(index * 0.045, 0.3)} y={18}>
          <ProductCard product={product} priority={index < priorityCount} />
        </Reveal>
      ))}
    </div>
  )
}
