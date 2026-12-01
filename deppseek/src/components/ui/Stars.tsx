import { Star } from 'lucide-react'
import { cn } from '../../lib/utils'

interface StarsProps {
  rating: number
  size?: number
  className?: string
  hideLabel?: boolean
}

export function Stars({ rating, size = 12, className, hideLabel }: StarsProps) {
  const percentage = Math.max(0, Math.min(100, (rating / 5) * 100))

  return (
    <span
      className={cn('inline-flex items-center', className)}
      role="img"
      aria-label={hideLabel ? undefined : `${rating.toFixed(1)} out of 5 stars`}
    >
      <span className="relative inline-flex" aria-hidden="true">
        <span className="flex items-center gap-0.5 text-[#d5d0c6]">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} size={size} strokeWidth={0} fill="currentColor" />
          ))}
        </span>
        <span
          className="absolute inset-y-0 left-0 flex items-center gap-0.5 overflow-hidden text-gold"
          style={{ width: `${percentage}%` }}
        >
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} size={size} strokeWidth={0} fill="currentColor" />
          ))}
        </span>
      </span>
    </span>
  )
}
