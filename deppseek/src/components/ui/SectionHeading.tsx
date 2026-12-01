import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = 'left',
  tone = 'dark',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <Reveal
      className={cn(
        'flex flex-col gap-8',
        centered && 'items-center text-center',
        action && !centered && 'lg:flex-row lg:items-end lg:justify-between',
        className,
      )}
    >
      <div className={cn('max-w-3xl', centered && 'flex flex-col items-center')}>
        {eyebrow && (
          <p
            className={cn(
              'eyebrow',
              tone === 'light' && 'text-cream/55',
              centered && 'eyebrow-center',
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            'mt-5 font-serif text-[clamp(2.5rem,5vw,4.6rem)] leading-[0.98] tracking-[-0.02em]',
            tone === 'light' ? 'text-cream' : 'text-ink',
          )}
        >
          {title}
        </h2>
        {description && (
          <div
            className={cn(
              'mt-6 max-w-xl text-[0.92rem] leading-7',
              tone === 'light' ? 'text-cream/60' : 'text-muted',
              centered && 'mx-auto',
            )}
          >
            {description}
          </div>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  )
}
