import { useEffect, useState } from 'react';
import { Heart, Package, User } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { WATCHES } from '../data/watches';
import { useStore } from '../store/useStore';
import { WatchCard } from '../components/ui/WatchCard';
import { formatDateVI, formatVND } from '../utils/format';
import { PageTransition } from '../components/layout/PageTransition';

type AccountTab = 'profile' | 'wishlist' | 'orders';

export function AccountPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as AccountTab) || 'profile';
  const [activeTab, setActiveTab] = useState<AccountTab>(initialTab);

  const profile = useStore((s) => s.profile);
  const updateProfile = useStore((s) => s.updateProfile);
  const wishlist = useStore((s) => s.wishlist);
  const orders = useStore((s) => s.orders);

  const [form, setForm] = useState(profile);

  useEffect(() => {
    const t = (searchParams.get('tab') as AccountTab) || 'profile';
    setActiveTab(t);
  }, [searchParams]);

  const switchTab = (tab: AccountTab) => {
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };

  const wishlistedWatches = WATCHES.filter((w) => wishlist.includes(w.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
  };

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="pb-8 border-b border-[#E5E2DC] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B] font-medium">
              Chronos Client Vault
            </p>
            <h1 className="font-serif text-4xl text-[#171717] mt-1">
              Xin chào, {profile.fullName}
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'profile', label: 'Hồ sơ cá nhân', icon: User },
              { id: 'wishlist', label: `Yêu thích (${wishlistedWatches.length})`, icon: Heart },
              { id: 'orders', label: `Đơn hàng (${orders.length})`, icon: Package },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => switchTab(tab.id as AccountTab)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#171717] text-[#F7F6F2] border-[#171717]'
                      : 'bg-[#F7F6F2] text-[#222222] border-[#E5E2DC] hover:border-[#A68A5B]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-10 max-w-2xl border border-[#E5E2DC] bg-[#F7F6F2] p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-serif text-2xl text-[#171717]">
              Thông tin thành viên Chronos Privé
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-[#66635E] mb-1.5">
                  Họ và tên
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
                  Số điện thoại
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
                  Email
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
                  Thành phố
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
                Địa chỉ mặc định
              </label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full bg-[#EFECE6]/45 border border-[#E5E2DC] focus:border-[#171717] px-3.5 py-2.5 text-sm focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="px-7 py-3 bg-[#171717] hover:bg-[#A68A5B] text-[#F7F6F2] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              Lưu thay đổi
            </button>
          </form>
        )}

        {/* Wishlist Tab */}
        {activeTab === 'wishlist' && (
          <div className="mt-10">
            {wishlistedWatches.length === 0 ? (
              <div className="border border-[#E5E2DC] bg-[#F7F6F2] py-16 text-center">
                <p className="font-serif text-3xl text-[#171717]">
                  Danh sách yêu thích đang trống
                </p>
                <p className="text-sm text-[#66635E] mt-2">
                  Nhấn biểu tượng trái tim trên các mẫu đồng hồ để lưu lại bộ sưu tập yêu thích của quý khách.
                </p>
                <Link
                  to="/collections"
                  className="mt-6 inline-block px-7 py-3 bg-[#171717] text-[#F7F6F2] text-xs uppercase tracking-[0.18em] hover:bg-[#A68A5B] transition-colors"
                >
                  Khám phá đồng hồ
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {wishlistedWatches.map((w, idx) => (
                  <WatchCard key={w.id} watch={w} index={idx} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="mt-10 space-y-5">
            {orders.length === 0 ? (
              <div className="border border-[#E5E2DC] bg-[#F7F6F2] py-16 text-center">
                <p className="font-serif text-3xl text-[#171717]">
                  Quý khách chưa có đơn hàng nào
                </p>
                <p className="text-sm text-[#66635E] mt-2">
                  Các đơn hàng sau khi thanh toán sẽ được lưu trữ chi tiết tại đây cùng thông tin bảo hành.
                </p>
                <Link
                  to="/collections"
                  className="mt-6 inline-block px-7 py-3 bg-[#171717] text-[#F7F6F2] text-xs uppercase tracking-[0.18em] hover:bg-[#A68A5B] transition-colors"
                >
                  Mua sắm ngay
                </Link>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-[#E5E2DC] bg-[#F7F6F2] p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5E2DC]">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-[#A68A5B] font-semibold">
                        Đơn hàng {order.id}
                      </p>
                      <p className="text-xs text-[#66635E] mt-0.5">
                        Đặt lúc {formatDateVI(order.createdAt)} · Giao tới {order.shipping.address}, {order.shipping.city}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-[#171717] text-[#F7F6F2] text-[10px] uppercase tracking-[0.18em]">
                      {order.status}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div key={item.watchId} className="flex items-center justify-between gap-4 text-sm">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 object-cover bg-[#F2EFE9] border border-[#E5E2DC]"
                          />
                          <div>
                            <p className="font-medium text-[#171717]">
                              {item.brand} — {item.name}
                            </p>
                            <p className="text-xs text-[#66635E]">Số lượng: {item.quantity}</p>
                          </div>
                        </div>
                        <span className="font-medium text-[#171717]">
                          {formatVND(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[#E5E2DC] flex justify-between text-sm font-semibold text-[#171717]">
                    <span>Tổng giá trị đơn hàng</span>
                    <span>{formatVND(order.total)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
