import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WATCHES } from '../data/watches';
import {
  CartItem,
  Order,
  OrderShippingInfo,
  ToastMessage,
  UserProfile,
} from '../types/watch';

interface StoreState {
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  profile: UserProfile;
  newsletterEmail: string | null;

  // Ephemeral UI states (excluded from persistence via partialize)
  isCartOpen: boolean;
  isSearchOpen: boolean;
  toasts: ToastMessage[];

  // Actions
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;

  addToCart: (watchId: string, quantity?: number, openDrawer?: boolean) => boolean;
  removeFromCart: (watchId: string) => void;
  updateCartQuantity: (watchId: string, quantity: number) => void;
  clearCart: () => void;

  toggleWishlist: (watchId: string) => void;
  updateProfile: (profile: UserProfile) => void;
  subscribeNewsletter: (email: string) => void;
  placeOrder: (shipping: OrderShippingInfo) => Order | null;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: ['rolex-datejust-36-champagne', 'cartier-ballon-bleu-33'],
      orders: [],
      profile: {
        fullName: 'Nguyễn Hoàng Anh',
        email: 'hoanganh.collector@chronos.vn',
        phone: '0908 686 888',
        address: '88 Đồng Khởi, Phường Bến Nghé, Quận 1',
        city: 'TP. Hồ Chí Minh',
      },
      newsletterEmail: null,

      isCartOpen: false,
      isSearchOpen: false,
      toasts: [],

      setCartOpen: (open) => set({ isCartOpen: open }),
      setSearchOpen: (open) => set({ isSearchOpen: open }),

      addToast: (toast) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        set((state) => ({
          toasts: [...state.toasts.slice(-3), { ...toast, id }],
        }));
        setTimeout(() => {
          get().removeToast(id);
        }, 3600);
      },

      removeToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        })),

      addToCart: (watchId, quantity = 1, openDrawer = false) => {
        const watch = WATCHES.find((w) => w.id === watchId);
        if (!watch) return false;
        if (watch.stock <= 0) {
          get().addToast({
            title: 'Sản phẩm tạm hết hàng',
            description: `${watch.name} hiện không còn trong kho.`,
            type: 'warning',
          });
          return false;
        }

        const existing = get().cart.find((item) => item.watchId === watchId);
        const currentQty = existing?.quantity ?? 0;
        const nextQty = Math.min(watch.stock, currentQty + quantity);

        if (currentQty >= watch.stock) {
          get().addToast({
            title: 'Đã đạt giới hạn tồn kho',
            description: `Hiện chỉ còn ${watch.stock} chiếc ${watch.name}.`,
            type: 'warning',
          });
          return false;
        }

        set((state) => ({
          cart: existing
            ? state.cart.map((item) =>
                item.watchId === watchId ? { ...item, quantity: nextQty } : item
              )
            : [...state.cart, { watchId, quantity: nextQty }],
          isCartOpen: openDrawer ? true : state.isCartOpen,
        }));

        get().addToast({
          title: 'Đã thêm vào giỏ hàng',
          description: `${watch.brand} — ${watch.name} (SL: ${nextQty})`,
          type: 'success',
        });
        return true;
      },

      removeFromCart: (watchId) => {
        const watch = WATCHES.find((w) => w.id === watchId);
        set((state) => ({
          cart: state.cart.filter((item) => item.watchId !== watchId),
        }));
        if (watch) {
          get().addToast({
            title: 'Đã xóa khỏi giỏ hàng',
            description: watch.name,
            type: 'info',
          });
        }
      },

      updateCartQuantity: (watchId, quantity) => {
        const watch = WATCHES.find((w) => w.id === watchId);
        if (!watch) return;

        if (quantity <= 0) {
          get().removeFromCart(watchId);
          return;
        }

        const clamped = Math.min(watch.stock, quantity);
        if (quantity > watch.stock) {
          get().addToast({
            title: 'Giới hạn tồn kho',
            description: `Chỉ còn tối đa ${watch.stock} sản phẩm trong kho.`,
            type: 'warning',
          });
        }

        set((state) => ({
          cart: state.cart.map((item) =>
            item.watchId === watchId ? { ...item, quantity: clamped } : item
          ),
        }));
      },

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (watchId) => {
        const watch = WATCHES.find((w) => w.id === watchId);
        const exists = get().wishlist.includes(watchId);
        set((state) => ({
          wishlist: exists
            ? state.wishlist.filter((id) => id !== watchId)
            : [...state.wishlist, watchId],
        }));

        if (watch) {
          get().addToast({
            title: exists ? 'Đã bỏ khỏi danh sách yêu thích' : 'Đã lưu vào danh sách yêu thích',
            description: `${watch.brand} ${watch.name}`,
            type: exists ? 'info' : 'success',
          });
        }
      },

      updateProfile: (profile) => {
        set({ profile });
        get().addToast({
          title: 'Đã cập nhật thông tin tài khoản',
          type: 'success',
        });
      },

      subscribeNewsletter: (email) => {
        set({ newsletterEmail: email });
        get().addToast({
          title: 'Đăng ký bản tin thành công',
          description: `Chronos Watches sẽ gửi bộ sưu tập giới hạn tới ${email}.`,
          type: 'success',
        });
      },

      placeOrder: (shipping) => {
        const { cart } = get();
        if (cart.length === 0) return null;

        const items = cart
          .map((item) => {
            const watch = WATCHES.find((w) => w.id === item.watchId);
            if (!watch) return null;
            return {
              watchId: watch.id,
              name: watch.name,
              brand: watch.brand,
              image: watch.images[0],
              unitPrice: watch.salePrice ?? watch.price,
              quantity: item.quantity,
            };
          })
          .filter((x): x is NonNullable<typeof x> => x !== null);

        if (items.length === 0) return null;

        const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
        const shippingFee = 0; // Complimentary insured armored delivery
        const order: Order = {
          id: `CHR-${Math.floor(100000 + Math.random() * 900000)}`,
          createdAt: new Date().toISOString(),
          items,
          subtotal,
          shippingFee,
          total: subtotal + shippingFee,
          shipping,
          status: 'Confirmed',
        };

        set((state) => ({
          orders: [order, ...state.orders],
          cart: [],
        }));

        get().addToast({
          title: 'Đặt hàng thành công',
          description: `Mã đơn hàng ${order.id} đã được ghi nhận.`,
          type: 'success',
        });

        return order;
      },
    }),
    {
      name: 'chronos-watches-storage',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        orders: state.orders,
        profile: state.profile,
        newsletterEmail: state.newsletterEmail,
      }),
    }
  )
);
