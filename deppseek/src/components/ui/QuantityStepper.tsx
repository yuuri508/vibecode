import { Minus, Plus } from 'lucide-react'
import { cn } from '../../lib/utils'

interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  label?: string
  compact?: boolean
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  label = 'Quantity',
  compact = false,
}: QuantityStepperProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center border border-line bg-transparent',
        compact ? 'h-9' : 'h-12',
      )}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={cn(
          'flex items-center justify-center text-ink transition-colors hover:text-gold-deep disabled:opacity-30',
          compact ? 'h-9 w-9' : 'h-12 w-11',
        )}
      >
        <Minus size={compact ? 12 : 14} strokeWidth={1.5} />
      </button>
      <span
        className={cn(
          'min-w-8 text-center font-sans text-[0.72rem] font-medium tabular-nums',
          compact ? 'px-1' : 'px-2',
        )}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={cn(
          'flex items-center justify-center text-ink transition-colors hover:text-gold-deep disabled:opacity-30',
          compact ? 'h-9 w-9' : 'h-12 w-11',
        )}
      >
        <Plus size={compact ? 12 : 14} strokeWidth={1.5} />
      </button>
    </div>
  )
}
