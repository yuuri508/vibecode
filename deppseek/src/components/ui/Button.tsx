import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '../../lib/utils'

type Variant = 'primary' | 'outline' | 'gold' | 'light' | 'text'
type Size = 'sm' | 'md' | 'lg'

const base =
  'group/btn inline-flex items-center justify-center gap-2.5 whitespace-nowrap border font-sans text-[0.68rem] font-medium uppercase tracking-[0.16em] transition-all duration-300 disabled:pointer-events-none disabled:opacity-40'

const variants: Record<Variant, string> = {
  primary:
    'border-ink bg-ink text-canvas hover:border-gold-deep hover:bg-gold-deep hover:text-cream',
  outline:
    'border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-canvas',
  gold: 'border-gold bg-gold text-ink hover:border-gold-deep hover:bg-gold-deep hover:text-cream',
  light:
    'border-cream/25 bg-transparent text-cream hover:border-cream hover:bg-cream hover:text-ink',
  text: 'border-transparent bg-transparent px-0 text-ink hover:text-gold-deep',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-5',
  md: 'h-12 px-7',
  lg: 'h-[3.4rem] px-9',
}

export function buttonStyles(variant: Variant = 'primary', size: Size = 'md') {
  return cn(base, variants[variant], variant === 'text' ? 'h-auto p-0' : sizes[size])
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  children: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={cn(buttonStyles(variant, size), className)} {...props}>
      {children}
    </button>
  )
}

interface ButtonLinkProps extends LinkProps {
  variant?: Variant
  size?: Size
  children: ReactNode
  className?: string
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={cn(buttonStyles(variant, size), className)} {...props}>
      {children}
    </Link>
  )
}
