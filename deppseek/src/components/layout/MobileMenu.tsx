import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Heart,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { collections } from '../../data/collections'
import { navigation, site } from '../../data/site'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { getCartCount } from '../../lib/catalog'
import { useAccountStore } from '../../store/account'
import { useCartStore } from '../../store/cart'
import { useUIStore } from '../../store/ui'
import { useWishlistStore } from '../../store/wishlist'
import { Logo } from '../ui/Logo'

export function MobileMenu() {
  const menuOpen = useUIStore((state) => state.menuOpen)
  const closeMenu = useUIStore((state) => state.closeMenu)
  const openSearch = useUIStore((state) => state.openSearch)
  const openAuth = useUIStore((state) => state.openAuth)
  const openCart = useUIStore((state) => state.openCart)
  const user = useAccountStore((state) => state.user)
  const cartCount = getCartCount(useCartStore((state) => state.items))
  const wishlistCount = useWishlistStore((state) => state.ids.length)

  useLockBodyScroll(menuOpen)

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [closeMenu, menuOpen])

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          initial={{ y: '-100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[1000] flex flex-col overflow-hidden bg-canvas lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="border-b border-line">
            <div className="container-x flex h-[72px] items-center justify-between">
              <Logo onClick={closeMenu} />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:bg-ink hover:text-canvas"
              >
                <X size={18} strokeWidth={1.3} />
              </button>
            </div>
          </div>

          <div className="container-x flex-1 overflow-y-auto py-8">
            <motion.nav
              aria-label="Mobile navigation"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.055, delayChildren: 0.16 } },
              }}
            >
              {navigation.map((item, index) => (
                <motion.div
                  key={item.to}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  className="border-b border-line/80"
                >
                  <Link
                    to={item.to}
                    onClick={closeMenu}
                    className="group flex items-baseline justify-between py-3.5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-[0.52rem] font-medium tracking-[0.18em] text-gold">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-[2.15rem] leading-tight tracking-[-0.015em] text-ink transition-colors group-hover:text-gold-deep">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.2}
                      className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </motion.div>
              ))}
            </motion.nav>

            <div className="mt-9">
              <p className="text-[0.55rem] font-medium uppercase tracking-[0.2em] text-muted">
                The collections
              </p>
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
                {collections.map((collection) => (
                  <Link
                    key={collection.slug}
                    to={`/collections/${collection.slug}`}
                    onClick={closeMenu}
                    className="text-[0.78rem] text-ink/80 transition-colors hover:text-gold-deep"
                  >
                    {collection.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-2.5">
              <Link
                to="/wishlist"
                onClick={closeMenu}
                className="flex items-center gap-2.5 border border-line px-3.5 py-3 text-[0.62rem] font-medium uppercase tracking-[0.13em] text-ink"
              >
                <Heart size={14} strokeWidth={1.4} />
                Wishlist
                {wishlistCount > 0 && <span className="text-gold-deep">({wishlistCount})</span>}
              </Link>
              {user ? (
                <Link
                  to="/account"
                  onClick={closeMenu}
                  className="flex items-center gap-2.5 border border-line px-3.5 py-3 text-[0.62rem] font-medium uppercase tracking-[0.13em] text-ink"
                >
                  <User size={14} strokeWidth={1.4} />
                  Account
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={openAuth}
                  className="flex items-center gap-2.5 border border-line px-3.5 py-3 text-left text-[0.62rem] font-medium uppercase tracking-[0.13em] text-ink"
                >
                  <User size={14} strokeWidth={1.4} />
                  Sign in
                </button>
              )}
              <button
                type="button"
                onClick={openSearch}
                className="flex items-center gap-2.5 border border-line px-3.5 py-3 text-left text-[0.62rem] font-medium uppercase tracking-[0.13em] text-ink"
              >
                <Search size={14} strokeWidth={1.4} />
                Search
              </button>
              <button
                type="button"
                onClick={openCart}
                className="flex items-center gap-2.5 border border-line px-3.5 py-3 text-left text-[0.62rem] font-medium uppercase tracking-[0.13em] text-ink"
              >
                <ShoppingBag size={14} strokeWidth={1.4} />
                Bag {cartCount > 0 && <span className="text-gold-deep">({cartCount})</span>}
              </button>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-line pt-5 text-[0.7rem] text-muted">
              <a href={`mailto:${site.email}`} className="hover:text-ink">
                {site.email}
              </a>
              <a href={`tel:${site.phoneHref}`} className="hover:text-ink">
                {site.phone}
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
