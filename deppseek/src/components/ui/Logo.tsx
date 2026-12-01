import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

interface LogoProps {
  tone?: 'dark' | 'light'
  className?: string
  onClick?: () => void
}

export function Logo({ tone = 'dark', className, onClick }: LogoProps) {
  return (
    <Link
      to="/"
      aria-label="Chronos Watches — home"
      onClick={onClick}
      className={cn(
        'group inline-flex flex-col items-center leading-none',
        tone === 'light' ? 'text-cream' : 'text-ink',
        className,
      )}
    >
      <span className="font-serif text-[1.35rem] font-medium tracking-[0.14em] sm:text-[1.5rem]">
        CHRONOS
      </span>
      <span className="mt-1 flex w-full items-center justify-center gap-1.5 text-[0.42rem] font-medium uppercase tracking-[0.42em] opacity-65">
        <span className="h-px w-3 bg-current" />
        Watches
        <span className="h-px w-3 bg-current" />
      </span>
      <span className="sr-only">Chronos Watches</span>
    </Link>
  )
}
