import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { WATCHES } from '../../data/watches';
import { useStore } from '../../store/useStore';
import { formatVND } from '../../utils/format';

export function CartDrawer() {
  const navigate = useNavigate();
  const isCartOpen = useStore((s) => s.isCartOpen);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const cart = useStore((s) => s.cart);
  const updateCartQuantity = useStore((s) => s.updateCartQuantity);
  const removeFromCart = useStore((s) => s.removeFromCart);

  const detailedItems = cart
    .map((item) => {
      const watch = WATCHES.find((w) => w.id === item.watchId);
      if (!watch) return null;
      const unitPrice = watch.salePrice ?? watch.price;
      return { ...item, watch, unitPrice, lineTotal: unitPrice * item.quantity };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = detailedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const totalCount = detailedItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    setCartOpen(false);
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-[#171717]/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
            aria-label="Giỏ hàng"
            className="fixed inset-y-0 right-0 w-full max-w-md bg-[#F7F6F2] border-l border-[#E5E2DC] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E5E2DC] flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl text-[#171717]">Shopping Bag</h2>
                <p className="text-xs text-[#66635E] mt-0.5">
                  {totalCount} {totalCount === 1 ? 'tuyệt tác' : 'tuyệt tác'} đã chọn
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Đóng giỏ hàng"
                className="p-2 text-[#222222] hover:text-[#A68A5B] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {detailedItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 border border-[#E5E2DC] flex items-center justify-center text-[#A68A5B] mb-4">
                    <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <p className="font-serif text-2xl text-[#171717]">Giỏ hàng đang trống</p>
                  <p className="text-xs text-[#66635E] mt-2 max-w-xs leading-relaxed">
                    Khám phá bộ sưu tập đồng hồ cơ khí Thụy Sĩ tinh tuyển tại Chronos Watches.
                  </p>
                  <Link
                    to="/collections"
                    onClick={() => setCartOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#171717] text-[#F7F6F2] text-xs uppercase tracking-[0.18em] hover:bg-[#A68A5B] transition-colors"
                  >
                    <span>Explore Collection</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                detailedItems.map(({ watch, quantity, unitPrice, lineTotal }) => (
                  <div
                    key={watch.id}
                    className="flex gap-4 pb-5 border-b border-[#E5E2DC] last:border-b-0"
                  >
                    <Link
                      to={`/product/${watch.slug}`}
                      onClick={() => setCartOpen(false)}
                      className="w-24 h-24 bg-[#F2EFE9] border border-[#E5E2DC] shrink-0 overflow-hidden"
                    >
                      <img
                        src={watch.images[0]}
                        alt={watch.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[#A68A5B]">
                              {watch.brand}
                            </p>
                            <Link
                              to={`/product/${watch.slug}`}
                              onClick={() => setCartOpen(false)}
                              className="font-serif text-lg text-[#171717] hover:text-[#A68A5B] transition-colors leading-tight block"
                            >
                              {watch.name}
                            </Link>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(watch.id)}
                            aria-label={`Xóa ${watch.name}`}
                            className="text-[#66635E] hover:text-red-700 transition-colors p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#66635E] mt-1">
                          Đơn giá: {formatVND(unitPrice)}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#E5E2DC] bg-[#F7F6F2]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(watch.id, quantity - 1)}
                            aria-label="Giảm số lượng"
                            className="w-7 h-7 flex items-center justify-center text-[#222222] hover:bg-[#EFECE6] transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium text-[#171717]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(watch.id, quantity + 1)}
                            disabled={quantity >= watch.stock}
                            aria-label="Tăng số lượng"
                            className="w-7 h-7 flex items-center justify-center text-[#222222] hover:bg-[#EFECE6] transition-colors disabled:opacity-35 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#171717]">
                          {formatVND(lineTotal)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {detailedItems.length > 0 && (
              <div className="px-6 py-5 border-t border-[#E5E2DC] bg-[#EFECE6]/60 space-y-4">
                <div className="flex items-center gap-2 text-xs text-[#66635E]">
                  <ShieldCheck className="w-4 h-4 text-[#A68A5B] shrink-0" />
                  <span>Miễn phí vận chuyển bảo hiểm toàn giá trị 100%</span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#66635E]">
                    <span>Tạm tính</span>
                    <span>{formatVND(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-base font-semibold text-[#171717] pt-2 border-t border-[#E5E2DC]">
                    <span>Tổng giá trị đơn hàng</span>
                    <span>{formatVND(subtotal)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/cart"
                    onClick={() => setCartOpen(false)}
                    className="py-3 px-4 border border-[#171717] text-center text-xs uppercase tracking-[0.16em] text-[#171717] hover:bg-[#171717] hover:text-[#F7F6F2] transition-colors"
                  >
                    Xem giỏ hàng
                  </Link>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="py-3 px-4 bg-[#171717] text-[#F7F6F2] text-xs uppercase tracking-[0.16em] hover:bg-[#A68A5B] transition-colors cursor-pointer"
                  >
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
