import { create } from 'zustand'
import type { ToastData } from '../types'

let counter = 0

interface ToastStore {
  toasts: ToastData[]
  addToast: (toast: Omit<ToastData, 'id'>) => string
  dismiss: (id: string) => void
  clear: () => void
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  addToast: (toast) => {
    counter += 1
    const id = `toast-${Date.now()}-${counter}`
    const next: ToastData = { id, tone: 'default', ...toast }
    set((state) => ({ toasts: [...state.toasts.slice(-2), next] }))
    return id
  },
  dismiss: (id) =>
    set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
  clear: () => set({ toasts: [] }),
}))
