import { ArrowLeft, ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { WATCHES } from '../data/watches';
import { useStore } from '../store/useStore';
import { formatVND } from '../utils/format';
import { PageTransition } from '../components/layout/PageTransition';

export function CartPage() {
  const navigate = useNavigate();
  const cart = useStore((s) => s.cart);
  const updateCartQuantity = useStore((s) => s.updateCartQuantity);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const clearCart = useStore((s) => s.clearCart);

  const items = cart
    .map((item) => {
      const watch = WATCHES.find((w) => w.id === item.watchId);
      if (!watch) return null;
      const unitPrice = watch.salePrice ?? watch.price;
      return { ...item, watch, unitPrice, lineTotal: unitPrice * item.quantity };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5E2DC]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B] font-medium">
              Your Selection
            </p>
            <h1 className="font-serif text-4xl text-[#171717] mt-1">
              Shopping Bag
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs uppercase tracking-[0.16em] text-[#66635E] hover:text-red-700 transition-colors cursor-pointer"
            >
              Xóa toàn bộ giỏ hàng
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="py-24 text-center max-w-md mx-auto">
            <div className="w-16 h-16 border border-[#E5E2DC] mx-auto flex items-center justify-center text-[#A68A5B] mb-5">
              <ShoppingBag className="w-7 h-7" strokeWidth={1.5} />
            </div>
            <h2 className="font-serif text-3xl text-[#171717]">
              Giỏ hàng của quý khách đang trống
            </h2>
            <p className="text-sm text-[#66635E] mt-2 leading-relaxed">
              Hãy khám phá các tuyệt tác đồng hồ cơ khí tinh tuyển của chúng tôi để bắt đầu bộ sưu tập.
            </p>
            <Link
              to="/collections"
              className="mt-7 inline-flex items-center gap-2 px-8 py-3.5 bg-[#171717] text-[#F7F6F2] text-xs uppercase tracking-[0.2em] hover:bg-[#A68A5B] transition-colors"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
            {/* Cart Table */}
            <div className="lg:col-span-8 space-y-6">
              {items.map(({ watch, quantity, unitPrice, lineTotal }) => (
                <div
                  key={watch.id}
                  className="flex flex-col sm:flex-row gap-5 p-5 border border-[#E5E2DC] bg-[#F7F6F2]"
                >
                  <Link
                    to={`/product/${watch.slug}`}
                    className="w-full sm:w-32 aspect-square bg-[#F2EFE9] border border-[#E5E2DC] shrink-0 overflow-hidden"
                  >
                    <img
                      src={watch.images[0]}
                      alt={watch.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#A68A5B]">
                          {watch.brand} · {watch.reference}
                        </p>
                        <Link
                          to={`/product/${watch.slug}`}
                          className="font-serif text-2xl text-[#171717] hover:text-[#A68A5B] transition-colors mt-1 block"
                        >
                          {watch.name}
                        </Link>
                        <p className="text-xs text-[#66635E] mt-1">
                          {watch.specs.caseSize} · {watch.specs.caseMaterial}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(watch.id)}
                        aria-label={`Xóa ${watch.name}`}
                        className="text-[#66635E] hover:text-red-700 transition-colors p-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 mt-5 pt-4 border-t border-[#E5E2DC]">
                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center border border-[#E5E2DC]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(watch.id, quantity - 1)}
                            aria-label="Giảm số lượng"
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#EFECE6] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-10 text-center text-sm font-medium">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(watch.id, quantity + 1)}
                            disabled={quantity >= watch.stock}
                            aria-label="Tăng số lượng"
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#EFECE6] disabled:opacity-35 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-xs text-[#66635E]">
                          Đơn giá: {formatVND(unitPrice)}
                        </span>
                      </div>

                      <p className="text-base font-semibold text-[#171717]">
                        {formatVND(lineTotal)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              <Link
                to="/collections"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#171717] hover:text-[#A68A5B] transition-colors pt-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Tiếp tục khám phá đồng hồ</span>
              </Link>
            </div>

            {/* Summary */}
            <aside className="lg:col-span-4">
              <div className="border border-[#E5E2DC] bg-[#EFECE6]/55 p-6 sm:p-7 space-y-5 sticky top-28">
                <h2 className="font-serif text-2xl text-[#171717] pb-4 border-b border-[#E5E2DC]">
                  Tóm tắt đơn hàng
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-[#66635E]">
                    <span>Tạm tính ({items.reduce((s, i) => s + i.quantity, 0)} sản phẩm)</span>
                    <span className="text-[#171717]">{formatVND(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#66635E]">
                    <span>Vận chuyển bảo hiểm</span>
                    <span className="text-[#A68A5B] font-medium">Miễn phí</span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#171717] pt-3 border-t border-[#E5E2DC]">
                    <span>Tổng giá trị đơn hàng</span>
                    <span>{formatVND(subtotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('/checkout')}
                  className="w-full py-4 bg-[#171717] hover:bg-[#A68A5B] text-[#F7F6F2] text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>

                <div className="flex items-start gap-2.5 pt-2 text-xs text-[#66635E] leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-[#A68A5B] shrink-0 mt-0.5" />
                  <span>
                    Bao gồm chứng nhận chính hãng, hộp sổ nguyên bản và bảo hiểm vận chuyển 100%.
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
