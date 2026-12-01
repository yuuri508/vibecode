import { useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WATCHES } from '../data/watches';
import { useStore } from '../store/useStore';
import { Order, OrderShippingInfo } from '../types/watch';
import { formatVND } from '../utils/format';
import { PageTransition } from '../components/layout/PageTransition';

export function CheckoutPage() {
  const cart = useStore((s) => s.cart);
  const profile = useStore((s) => s.profile);
  const placeOrder = useStore((s) => s.placeOrder);

  const [form, setForm] = useState<OrderShippingInfo>({
    fullName: profile.fullName,
    email: profile.email,
    phone: profile.phone,
    address: profile.address,
    city: profile.city,
    paymentMethod: 'bank_transfer',
    note: '',
  });
  const [error, setError] = useState('');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  const items = cart
    .map((item) => {
      const watch = WATCHES.find((w) => w.id === item.watchId);
      if (!watch) return null;
      const unitPrice = watch.salePrice ?? watch.price;
      return { ...item, watch, unitPrice, lineTotal: unitPrice * item.quantity };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim() || !form.address.trim()) {
      setError('Vui lòng điền đầy đủ họ tên, email, số điện thoại và địa chỉ giao hàng.');
      return;
    }
    setError('');
    const order = placeOrder(form);
    if (order) {
      setCompletedOrder(order);
    }
  };

  if (completedOrder) {
    return (
      <PageTransition>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="w-16 h-16 border border-[#A68A5B] mx-auto flex items-center justify-center text-[#A68A5B] mb-6">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B]">
            Order Confirmed
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#171717] mt-2">
            Cảm ơn quý khách đã tin chọn Chronos
          </h1>
          <p className="text-sm text-[#66635E] mt-3 max-w-lg mx-auto leading-relaxed">
            Đơn hàng <strong className="text-[#171717]">{completedOrder.id}</strong> đã được tiếp nhận. Chuyên viên Private Concierge sẽ liên hệ xác nhận lịch bàn giao bảo mật trong vòng 30 phút.
          </p>

          <div className="mt-10 border border-[#E5E2DC] bg-[#F7F6F2] p-6 sm:p-8 text-left space-y-4">
            <div className="flex justify-between text-xs uppercase tracking-[0.16em] text-[#66635E] pb-3 border-b border-[#E5E2DC]">
              <span>Mã đơn hàng: {completedOrder.id}</span>
              <span className="text-[#A68A5B] font-semibold">Đã xác nhận</span>
            </div>

            {completedOrder.items.map((item) => (
              <div key={item.watchId} className="flex items-center justify-between text-sm">
                <span>
                  {item.brand} {item.name} × {item.quantity}
                </span>
                <span className="font-medium">
                  {formatVND(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}

            <div className="pt-4 border-t border-[#E5E2DC] flex justify-between text-base font-semibold text-[#171717]">
              <span>Tổng thanh toán</span>
              <span>{formatVND(completedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/account?tab=orders"
              className="px-7 py-3.5 bg-[#171717] text-[#F7F6F2] text-xs uppercase tracking-[0.18em] hover:bg-[#A68A5B] transition-colors"
            >
              Xem lịch sử đơn hàng
            </Link>
            <Link
              to="/collections"
              className="px-7 py-3.5 border border-[#171717] text-[#171717] text-xs uppercase tracking-[0.18em] hover:bg-[#171717] hover:text-[#F7F6F2] transition-colors"
            >
              Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (items.length === 0) {
    return (
      <PageTransition>
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <h1 className="font-serif text-4xl text-[#171717]">Chưa có sản phẩm để thanh toán</h1>
          <p className="text-sm text-[#66635E] mt-2">
            Quý khách vui lòng chọn đồng hồ vào giỏ hàng trước khi tiến hành thanh toán.
          </p>
          <Link
            to="/collections"
            className="mt-6 inline-flex items-center gap-2 px-7 py-3.5 bg-[#171717] text-[#F7F6F2] text-xs uppercase tracking-[0.18em] hover:bg-[#A68A5B] transition-colors"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="pb-8 border-b border-[#E5E2DC]">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B] font-medium">
            Private Concierge Checkout
          </p>
          <h1 className="font-serif text-4xl text-[#171717] mt-1">
            Hoàn tất đơn hàng
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
          {/* Shipping & Payment Form */}
          <div className="lg:col-span-7 space-y-8">
            <div className="border border-[#E5E2DC] bg-[#F7F6F2] p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl text-[#171717]">
                1. Thông tin giao nhận
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#66635E] mb-1.5">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full bg-[#EFECE6]/45 border border-[#E5E2DC] focus:border-[#171717] px-3.5 py-2.5 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#66635E] mb-1.5">
                    Số điện thoại *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-[#EFECE6]/45 border border-[#E5E2DC] focus:border-[#171717] px-3.5 py-2.5 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#66635E] mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#EFECE6]/45 border border-[#E5E2DC] focus:border-[#171717] px-3.5 py-2.5 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#66635E] mb-1.5">
                    Tỉnh / Thành phố
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full bg-[#EFECE6]/45 border border-[#E5E2DC] focus:border-[#171717] px-3.5 py-2.5 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#66635E] mb-1.5">
                  Địa chỉ giao nhận *
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full bg-[#EFECE6]/45 border border-[#E5E2DC] focus:border-[#171717] px-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#66635E] mb-1.5">
                  Ghi chú thêm (cỡ cổ tay, thời gian nhận...)
                </label>
                <textarea
                  rows={2}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Ví dụ: Hỗ trợ cắt mắt dây cho cổ tay 16.5cm"
                  className="w-full bg-[#EFECE6]/45 border border-[#E5E2DC] focus:border-[#171717] px-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>
            </div>

            <div className="border border-[#E5E2DC] bg-[#F7F6F2] p-6 sm:p-8 space-y-4">
              <h2 className="font-serif text-2xl text-[#171717]">
                2. Phương thức thanh toán
              </h2>

              {[
                {
                  id: 'bank_transfer',
                  title: 'Chuyển khoản ngân hàng ưu tiên (VIP Wire)',
                  desc: 'Xác nhận tức thì kèm hóa đơn VAT & chứng thư kiểm định.',
                },
                {
                  id: 'credit_card',
                  title: 'Thẻ tín dụng Quốc tế (Visa / Mastercard / Amex)',
                  desc: 'Hỗ trợ trả góp 0% lãi suất qua đối tác ngân hàng.',
                },
                {
                  id: 'boutique_pickup',
                  title: 'Thanh toán & nhận trực tiếp tại Salon Chronos',
                  desc: 'Trải nghiệm lên tay riêng tư tại 88 Đồng Khởi (Q.1) hoặc 24 Tràng Tiền.',
                },
              ].map((method) => (
                <label
                  key={method.id}
                  className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                    form.paymentMethod === method.id
                      ? 'border-[#171717] bg-[#EFECE6]/60'
                      : 'border-[#E5E2DC] hover:border-[#A68A5B]'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={form.paymentMethod === method.id}
                    onChange={() =>
                      setForm({
                        ...form,
                        paymentMethod: method.id as OrderShippingInfo['paymentMethod'],
                      })
                    }
                    className="mt-1 accent-[#171717]"
                  />
                  <div>
                    <p className="text-sm font-medium text-[#171717]">{method.title}</p>
                    <p className="text-xs text-[#66635E] mt-0.5">{method.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-5">
            <div className="border border-[#E5E2DC] bg-[#EFECE6]/55 p-6 sm:p-8 space-y-5 sticky top-28">
              <h2 className="font-serif text-2xl text-[#171717] pb-4 border-b border-[#E5E2DC]">
                Chi tiết đơn hàng
              </h2>

              <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
                {items.map(({ watch, quantity, lineTotal }) => (
                  <div key={watch.id} className="flex items-center gap-3.5">
                    <img
                      src={watch.images[0]}
                      alt={watch.name}
                      className="w-16 h-16 object-cover bg-[#F2EFE9] border border-[#E5E2DC] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#A68A5B]">
                        {watch.brand}
                      </p>
                      <p className="font-serif text-base text-[#171717] truncate">
                        {watch.name}
                      </p>
                      <p className="text-xs text-[#66635E]">Số lượng: {quantity}</p>
                    </div>
                    <span className="text-sm font-medium text-[#171717] shrink-0">
                      {formatVND(lineTotal)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E5E2DC] space-y-2 text-sm">
                <div className="flex justify-between text-[#66635E]">
                  <span>Tạm tính</span>
                  <span>{formatVND(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#66635E]">
                  <span>Giao nhận bảo mật có bảo hiểm</span>
                  <span className="text-[#A68A5B] font-medium">Miễn phí</span>
                </div>
                <div className="flex justify-between text-lg font-semibold text-[#171717] pt-3 border-t border-[#E5E2DC]">
                  <span>Tổng cộng</span>
                  <span>{formatVND(subtotal)}</span>
                </div>
              </div>

              {error && <p className="text-xs text-red-700">{error}</p>}

              <button
                type="submit"
                className="w-full py-4 bg-[#171717] hover:bg-[#A68A5B] text-[#F7F6F2] text-xs font-semibold uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Xác nhận đặt hàng</span>
              </button>

              <div className="flex items-center gap-2 text-xs text-[#66635E]">
                <ShieldCheck className="w-4 h-4 text-[#A68A5B] shrink-0" />
                <span>Thông tin của quý khách được mã hóa và bảo mật tuyệt đối.</span>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </PageTransition>
  );
}
