import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '../types'

interface AccountStore {
  user: User | null
  signIn: (user: User) => void
  signOut: () => void
}

export const useAccountStore = create<AccountStore>()(
  persist(
    (set) => ({
      user: null,
      signIn: (user) => set({ user }),
      signOut: () => set({ user: null }),
    }),
    {
      name: 'chronos-account',
      version: 1,
      partialize: (state) => ({ user: state.user }),
    },
  ),
)
