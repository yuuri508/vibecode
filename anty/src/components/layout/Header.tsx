import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../../store/useStore';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/collections' },
  { label: 'Men', to: '/collections?category=men' },
  { label: 'Women', to: '/collections?category=women' },
  { label: 'About Us', to: '/about' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const cart = useStore((s) => s.cart);
  const wishlist = useStore((s) => s.wishlist);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const setSearchOpen = useStore((s) => s.setSearchOpen);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  const isNavActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    if (to.includes('?')) {
      return `${location.pathname}${location.search}` === to;
    }
    return location.pathname === to && !location.search;
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#F7F6F2]/95 backdrop-blur-md border-[#E5E2DC] shadow-[0_4px_24px_rgba(23,23,23,0.04)]'
            : 'bg-[#F7F6F2] border-[#E5E2DC]'
        }`}
      >
        {/* Top Prestige Bar */}
        <div className="bg-[#171717] text-[#E5E2DC] text-[10px] tracking-[0.22em] uppercase py-1.5 px-4 text-center">
          Swiss Certified Authenticity · 5-Year International Warranty · Complimentary Insured Delivery
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Mở menu điều hướng"
            className="lg:hidden p-2 -ml-2 text-[#171717] hover:text-[#A68A5B] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Brand Logo */}
          <Link
            to="/"
            className="flex flex-col items-start lg:items-start group shrink-0"
          >
            <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] text-[#171717] font-semibold leading-none group-hover:text-[#A68A5B] transition-colors">
              CHRONOS
            </span>
            <span className="text-[9px] tracking-[0.38em] uppercase text-[#A68A5B] mt-1 font-medium">
              WATCHES · GENÈVE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-9">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`relative text-xs uppercase tracking-[0.18em] py-1 transition-colors ${
                    active
                      ? 'text-[#171717] font-semibold'
                      : 'text-[#66635E] hover:text-[#171717]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#A68A5B]"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Tìm kiếm đồng hồ"
              className="p-2 text-[#222222] hover:text-[#A68A5B] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <Link
              to="/account?tab=wishlist"
              aria-label="Danh sách yêu thích"
              className="relative hidden sm:inline-flex p-2 text-[#222222] hover:text-[#A68A5B] transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-0.5 w-4 h-4 rounded-full bg-[#A68A5B] text-[#F7F6F2] text-[9px] font-semibold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/account"
              aria-label="Tài khoản khách hàng"
              className="p-2 text-[#222222] hover:text-[#A68A5B] transition-colors"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Giỏ hàng"
              className="relative inline-flex items-center gap-2 pl-2 pr-2.5 py-2 text-[#171717] hover:text-[#A68A5B] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              <span className="text-xs font-medium tracking-wider hidden sm:inline">
                Bag
              </span>
              <span className="min-w-5 h-5 px-1 rounded-full bg-[#171717] text-[#F7F6F2] text-[10px] font-semibold flex items-center justify-center">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#171717]/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.28 }}
              className="fixed inset-y-0 left-0 w-80 max-w-[85vw] bg-[#F7F6F2] border-r border-[#E5E2DC] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#E5E2DC]">
                  <div>
                    <p className="font-serif text-xl tracking-[0.2em] text-[#171717] font-semibold">
                      CHRONOS
                    </p>
                    <p className="text-[9px] tracking-[0.35em] uppercase text-[#A68A5B]">
                      WATCHES
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Đóng menu"
                    className="p-2 text-[#171717] hover:text-[#A68A5B] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => {
                    const active = isNavActive(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`px-3 py-3 text-sm uppercase tracking-[0.18em] border-b border-[#E5E2DC]/60 transition-colors ${
                          active
                            ? 'text-[#A68A5B] font-semibold'
                            : 'text-[#222222] hover:text-[#A68A5B]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                  <Link
                    to="/account?tab=wishlist"
                    className="px-3 py-3 text-sm uppercase tracking-[0.18em] border-b border-[#E5E2DC]/60 text-[#222222] hover:text-[#A68A5B] flex items-center justify-between"
                  >
                    <span>Wishlist</span>
                    <span className="text-xs text-[#A68A5B]">({wishlist.length})</span>
                  </Link>
                  <Link
                    to="/cart"
                    className="px-3 py-3 text-sm uppercase tracking-[0.18em] border-b border-[#E5E2DC]/60 text-[#222222] hover:text-[#A68A5B] flex items-center justify-between"
                  >
                    <span>Shopping Bag</span>
                    <span className="text-xs text-[#A68A5B]">({cartCount})</span>
                  </Link>
                </nav>
              </div>

              <div className="pt-6 border-t border-[#E5E2DC] text-xs text-[#66635E] space-y-1.5">
                <p className="uppercase tracking-[0.18em] text-[#171717] font-medium">
                  Saigon Flagship Salon
                </p>
                <p>88 Đồng Khởi, Quận 1, TP. HCM</p>
                <p>Concierge: +84 28 3822 8899</p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
