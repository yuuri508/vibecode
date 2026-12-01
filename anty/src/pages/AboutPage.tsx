import { useState } from 'react';
import { Award, CheckCircle2, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../components/layout/PageTransition';
import { useStore } from '../store/useStore';

export function AboutPage() {
  const addToast = useStore((s) => s.addToast);
  const [booked, setBooked] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [salon, setSalon] = useState('Saigon Flagship — 88 Đồng Khởi, Q.1');

  const handleAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim()) {
      addToast({
        title: 'Vui lòng nhập đủ thông tin',
        description: 'Nhập họ tên và số điện thoại để đặt lịch hẹn riêng tư.',
        type: 'warning',
      });
      return;
    }
    setBooked(true);
    addToast({
      title: 'Đặt lịch Private Salon thành công',
      description: `Chuyên viên tại ${salon} sẽ liên hệ với ${guestName}.`,
      type: 'success',
    });
  };

  return (
    <PageTransition>
      <section className="border-b border-[#E5E2DC] bg-[#EFECE6]/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B] font-medium">
            Maison Heritage
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#171717] mt-2">
            About CHRONOS WATCHES
          </h1>
          <p className="text-sm sm:text-base text-[#66635E] mt-4 max-w-2xl leading-relaxed">
            Từ năm 1998, Chronos Watches đã trở thành điểm hẹn tin cậy của những nhà sưu tầm đồng hồ cơ khí Thụy Sĩ tại Việt Nam, kết hợp chuẩn mực thẩm định Geneva với dịch vụ chăm sóc cá nhân hóa.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden border border-[#E5E2DC] bg-[#EFECE6]">
              <img
                src="/images/about-atelier.jpg"
                alt="Geneva Watchmaking Workbench"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#171717]">
              Triết lý "Timeless Elegance, Built To Last"
            </h2>
            <p className="text-sm text-[#66635E] leading-relaxed">
              Một chiếc đồng hồ cao cấp không chỉ đo đếm thời gian — đó là một tác phẩm cơ khí thu nhỏ kết tinh hàng trăm giờ chế tác thủ công, mang giá trị truyền đời qua nhiều thế hệ.
            </p>
            <p className="text-sm text-[#66635E] leading-relaxed">
              Tại xưởng kỹ thuật Chronos Atelier, đội ngũ nghệ nhân được đào tạo theo tiêu chuẩn WOSTEP Thụy Sĩ trực tiếp kiểm tra độ kín nước, biên độ dao động, sai số COSC và độ nguyên bản của từng bộ phận trước khi đưa lên kệ trưng bày.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 border border-[#E5E2DC]">
                <ShieldCheck className="w-5 h-5 text-[#A68A5B] mb-2" />
                <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]">
                  18 Bước Thẩm Định
                </p>
              </div>
              <div className="p-4 border border-[#E5E2DC]">
                <Award className="w-5 h-5 text-[#A68A5B] mb-2" />
                <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]">
                  Bảo Hành 5 Năm
                </p>
              </div>
              <div className="p-4 border border-[#E5E2DC]">
                <Clock className="w-5 h-5 text-[#A68A5B] mb-2" />
                <p className="text-xs font-semibold uppercase tracking-wider text-[#171717]">
                  Hậu Mãi Trọn Đời
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Salons & Private Appointment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-20 pt-16 border-t border-[#E5E2DC]">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B] font-medium">
              Our Boutiques
            </p>
            <h2 className="font-serif text-3xl text-[#171717]">
              Không gian trải nghiệm Private Salon
            </h2>

            <div className="space-y-4">
              <div className="p-5 border border-[#E5E2DC] bg-[#F7F6F2]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#A68A5B] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-xl text-[#171717]">
                      Saigon Flagship Salon
                    </h3>
                    <p className="text-xs text-[#66635E] mt-1">
                      88 Đồng Khởi, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh
                    </p>
                    <p className="text-xs text-[#222222] mt-1.5">
                      09:00 – 21:00 hàng ngày · +84 28 3822 8899
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 border border-[#E5E2DC] bg-[#F7F6F2]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#A68A5B] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-xl text-[#171717]">
                      Hanoi Heritage Salon
                    </h3>
                    <p className="text-xs text-[#66635E] mt-1">
                      24 Tràng Tiền, Quận Hoàn Kiếm, Hà Nội
                    </p>
                    <p className="text-xs text-[#222222] mt-1.5">
                      09:30 – 20:30 hàng ngày · +84 24 3938 6688
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 border border-[#E5E2DC] bg-[#EFECE6]/55 p-6 sm:p-8">
            <h3 className="font-serif text-2xl text-[#171717]">
              Đặt lịch lên tay & Tư vấn riêng tư
            </h3>
            <p className="text-xs text-[#66635E] mt-1.5">
              Chuyên viên của chúng tôi sẽ chuẩn bị trước những mẫu đồng hồ quý khách quan tâm.
            </p>

            {booked ? (
              <div className="mt-6 p-5 bg-[#171717] text-[#F7F6F2] space-y-3">
                <div className="flex items-center gap-2 text-[#A68A5B]">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="text-xs uppercase tracking-[0.18em] font-semibold">
                    Đã xác nhận lịch hẹn
                  </span>
                </div>
                <p className="text-sm text-[#E5E2DC]">
                  Cảm ơn {guestName}. Chúng tôi đã ghi nhận lịch hẹn tại {salon} và sẽ gọi xác nhận qua số {guestPhone}.
                </p>
                <Link
                  to="/collections"
                  className="inline-block text-xs uppercase tracking-[0.16em] text-[#A68A5B] underline"
                >
                  Khám phá bộ sưu tập trong khi chờ
                </Link>
              </div>
            ) : (
              <form onSubmit={handleAppointment} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#66635E] mb-1">
                    Họ và tên
                  </label>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full bg-[#F7F6F2] border border-[#E5E2DC] focus:border-[#171717] px-3.5 py-2.5 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#66635E] mb-1">
                    Số điện thoại
                  </label>
                  <input
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="0909 xxx xxx"
                    className="w-full bg-[#F7F6F2] border border-[#E5E2DC] focus:border-[#171717] px-3.5 py-2.5 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#66635E] mb-1">
                    Chọn Salon
                  </label>
                  <select
                    value={salon}
                    onChange={(e) => setSalon(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-[#E5E2DC] focus:border-[#171717] px-3.5 py-2.5 text-sm focus:outline-none cursor-pointer"
                  >
                    <option>Saigon Flagship — 88 Đồng Khởi, Q.1</option>
                    <option>Hanoi Heritage Salon — 24 Tràng Tiền, Hoàn Kiếm</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#171717] hover:bg-[#A68A5B] text-[#F7F6F2] text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  Đặt lịch hẹn Private Salon
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
