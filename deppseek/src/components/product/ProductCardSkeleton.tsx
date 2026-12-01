import { cn } from '../../lib/utils'

export function ProductCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col', className)} aria-hidden="true">
      <div className="skeleton aspect-[4/5] w-full" />
      <div className="pt-5">
        <div className="skeleton h-2 w-24" />
        <div className="skeleton mt-4 h-5 w-3/5" />
        <div className="mt-4 flex items-center justify-between border-t border-line/80 pt-4">
          <div className="skeleton h-3 w-28" />
          <div className="skeleton h-2.5 w-10" />
        </div>
      </div>
    </div>
  )
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      aria-label="Loading timepieces"
      role="status"
    >
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  )
}
