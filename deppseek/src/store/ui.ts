import { create } from 'zustand'

interface UIStore {
  cartOpen: boolean
  searchOpen: boolean
  menuOpen: boolean
  authOpen: boolean
  openCart: () => void
  closeCart: () => void
  openSearch: () => void
  closeSearch: () => void
  openMenu: () => void
  closeMenu: () => void
  openAuth: () => void
  closeAuth: () => void
  closeAll: () => void
}

export const useUIStore = create<UIStore>((set) => ({
  cartOpen: false,
  searchOpen: false,
  menuOpen: false,
  authOpen: false,
  openCart: () =>
    set({ cartOpen: true, searchOpen: false, menuOpen: false, authOpen: false }),
  closeCart: () => set({ cartOpen: false }),
  openSearch: () =>
    set({ searchOpen: true, cartOpen: false, menuOpen: false, authOpen: false }),
  closeSearch: () => set({ searchOpen: false }),
  openMenu: () =>
    set({ menuOpen: true, searchOpen: false, cartOpen: false, authOpen: false }),
  closeMenu: () => set({ menuOpen: false }),
  openAuth: () =>
    set({ authOpen: true, searchOpen: false, cartOpen: false, menuOpen: false }),
  closeAuth: () => set({ authOpen: false }),
  closeAll: () =>
    set({ cartOpen: false, searchOpen: false, menuOpen: false, authOpen: false }),
}))
