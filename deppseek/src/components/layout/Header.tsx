import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useScrolled } from '../../hooks/useScrolled'
import { getCartCount } from '../../lib/catalog'
import { cn } from '../../lib/utils'
import { useAccountStore } from '../../store/account'
import { useCartStore } from '../../store/cart'
import { useUIStore } from '../../store/ui'
import { useWishlistStore } from '../../store/wishlist'
import { navigation } from '../../data/site'
import { Logo } from '../ui/Logo'

function CountBadge({ count }: { count: number }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -right-1.5 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-gold px-1 font-sans text-[9px] font-semibold leading-none text-ink"
        >
          {count > 99 ? '99+' : count}
        </motion.span>
      )}
    </AnimatePresence>
  )
}

function isNavActive(pathname: string, to: string) {
  if (to === '/') return pathname === '/'
  if (to === '/collections') return pathname === '/collections'
  return pathname === to
}

export function Header() {
  const scrolled = useScrolled(12)
  const location = useLocation()
  const cartItems = useCartStore((state) => state.items)
  const wishlistCount = useWishlistStore((state) => state.ids.length)
  const user = useAccountStore((state) => state.user)
  const openCart = useUIStore((state) => state.openCart)
  const openSearch = useUIStore((state) => state.openSearch)
  const openMenu = useUIStore((state) => state.openMenu)
  const openAuth = useUIStore((state) => state.openAuth)
  const cartCount = getCartCount(cartItems)

  return (
    <>
      <div className="bg-night text-cream/60">
        <div className="container-x flex h-[34px] items-center justify-center text-[0.54rem] font-medium uppercase tracking-[0.2em] sm:justify-between">
          <p className="hidden sm:block">Geneva · Since 1987</p>
          <p className="flex items-center gap-2 text-center">
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
            Complimentary insured delivery &amp; five-year warranty
          </p>
          <p className="hidden sm:block">Saigon · Hanoi</p>
        </div>
      </div>

      <header
        className={cn(
          'sticky top-0 z-50 border-b transition-all duration-500',
          scrolled
            ? 'border-line bg-canvas/95 shadow-[0_12px_30px_-25px_rgba(23,23,23,0.4)] backdrop-blur-md'
            : 'border-transparent bg-canvas',
        )}
      >
        <div className="container-x">
          <div className="flex h-[72px] items-center justify-between gap-4 lg:grid lg:h-[84px] lg:grid-cols-[1fr_auto_1fr]">
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-5 lg:flex xl:gap-7"
            >
              {navigation.map((item) => {
                const active = isNavActive(location.pathname, item.to)
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={cn(
                      'relative py-2 text-[0.6rem] font-medium uppercase tracking-[0.17em] transition-colors duration-300',
                      active ? 'text-ink' : 'text-muted hover:text-ink',
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        'absolute bottom-0 left-0 h-px bg-gold transition-all duration-500',
                        active ? 'w-full' : 'w-0',
                      )}
                    />
                  </NavLink>
                )
              })}
            </nav>

            <div className="lg:justify-self-center">
              <Logo />
            </div>

            <div className="flex items-center justify-end gap-0.5 sm:gap-1 lg:justify-self-end">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Search the collection"
                title="Search"
                className="relative flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-gold-deep"
              >
                <Search size={18} strokeWidth={1.35} />
              </button>

              <Link
                to="/wishlist"
                aria-label={`Wishlist, ${wishlistCount} saved`}
                title="Wishlist"
                className="relative hidden h-10 w-10 items-center justify-center text-ink transition-colors hover:text-gold-deep lg:flex"
              >
                <Heart size={18} strokeWidth={1.35} />
                <CountBadge count={wishlistCount} />
              </Link>

              {user ? (
                <Link
                  to="/account"
                  aria-label={`Account, signed in as ${user.name}`}
                  title="Account"
                  className="relative hidden h-10 w-10 items-center justify-center text-ink transition-colors hover:text-gold-deep lg:flex"
                >
                  <User size={18} strokeWidth={1.35} />
                  <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-gold" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={openAuth}
                  aria-label="Sign in to your account"
                  title="Account"
                  className="relative hidden h-10 w-10 items-center justify-center text-ink transition-colors hover:text-gold-deep lg:flex"
                >
                  <User size={18} strokeWidth={1.35} />
                </button>
              )}

              <button
                type="button"
                onClick={openCart}
                aria-label={`Shopping bag, ${cartCount} items`}
                title="Bag"
                className="relative flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-gold-deep"
              >
                <ShoppingBag size={18} strokeWidth={1.35} />
                <CountBadge count={cartCount} />
              </button>

              <button
                type="button"
                onClick={openMenu}
                aria-label="Open menu"
                title="Menu"
                className="flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-gold-deep lg:hidden"
              >
                <Menu size={20} strokeWidth={1.35} />
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
