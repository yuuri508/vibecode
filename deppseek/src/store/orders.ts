import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Order } from '../types'

interface OrdersStore {
  orders: Order[]
  addOrder: (order: Order) => void
  getOrder: (id: string) => Order | undefined
}

export const useOrdersStore = create<OrdersStore>()(
  persist(
    (set, get) => ({
      orders: [],
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
      getOrder: (id) => get().orders.find((order) => order.id === id),
    }),
    {
      name: 'chronos-orders',
      version: 1,
      partialize: (state) => ({ orders: state.orders }),
    },
  ),
)
