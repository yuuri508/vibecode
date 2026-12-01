import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { COLLECTIONS, CUSTOMER_REVIEWS, WATCHES } from '../data/watches';
import { WatchCard } from '../components/ui/WatchCard';
import { PageTransition } from '../components/layout/PageTransition';
import { useStore } from '../store/useStore';
import { WatchCategory } from '../types/watch';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Chứng nhận chính hãng 100%',
    description:
      'Mỗi chiếc đồng hồ đều đi kèm chứng thư xuất xưởng, hộp sổ nguyên bản và quy trình kiểm định 18 bước bởi nghệ nhân Thụy Sĩ.',
  },
  {
    icon: Award,
    title: 'Bảo hành quốc tế 5 năm',
    description:
      'Cam kết bảo dưỡng bộ máy cơ khí, cân chỉnh sai số và thay thế linh kiện chính hãng lên tới 60 tháng tại salon Chronos.',
  },
  {
    icon: Truck,
    title: 'Giao nhận bảo mật toàn quốc',
    description:
      'Vận chuyển chuyên biệt có bảo hiểm 100% giá trị đơn hàng hoặc bàn giao trực tiếp bởi chuyên viên tại tư gia.',
  },
  {
    icon: Compass,
    title: 'Đặc quyền Private Concierge',
    description:
      'Tư vấn 1:1 cùng chuyên gia sưu tầm, hỗ trợ tìm kiếm phiên bản giới hạn và chính sách thu đổi nâng cấp minh bạch.',
  },
];

export function HomePage() {
  const [activeTab, setActiveTab] = useState<'all' | WatchCategory>('all');
  const [emailInput, setEmailInput] = useState('');
  const [emailError, setEmailError] = useState('');

  const newsletterEmail = useStore((s) => s.newsletterEmail);
  const subscribeNewsletter = useStore((s) => s.subscribeNewsletter);

  const showcasedWatches =
    activeTab === 'all'
      ? WATCHES.slice(0, 8)
      : WATCHES.filter((w) => w.categories.includes(activeTab));

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = emailInput.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setEmailError('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    setEmailError('');
    subscribeNewsletter(cleaned);
    setEmailInput('');
  };

  return (
    <PageTransition>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#171717] text-[#F7F6F2] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-watch.jpg"
            alt="Chronos Watches — Timeless Elegance"
            className="w-full h-full object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/75 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2.5 border border-[#A68A5B]/50 px-3.5 py-1.5 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#A68A5B]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B]">
                Haute Horlogerie · Geneva Atelier
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[0.04em] leading-[1.08] text-[#F7F6F2]">
              TIMELESS ELEGANCE, BUILT TO LAST
            </h1>

            <p className="mt-6 text-sm sm:text-base text-[#E5E2DC]/85 leading-relaxed max-w-xl font-light">
              CHRONOS WATCHES tôn vinh tinh hoa chế tác đồng hồ cơ khí Thụy Sĩ — nơi từng bánh răng siêu vi, mặt số thủ công và chất liệu quý hiếm hội tụ để lưu giữ dấu ấn vượt thời gian trên cổ tay bạn.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/collections"
                className="inline-flex items-center gap-3 bg-[#A68A5B] hover:bg-[#F7F6F2] text-[#171717] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] transition-colors duration-300"
              >
                <span>EXPLORE COLLECTION</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border border-[#E5E2DC]/40 hover:border-[#A68A5B] text-[#F7F6F2] px-7 py-4 text-xs uppercase tracking-[0.2em] transition-colors duration-300"
              >
                <span>The Maison</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURED COLLECTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B] font-medium">
              Curated Categories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#171717] mt-2">
              Featured Collections
            </h2>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#171717] hover:text-[#A68A5B] transition-colors"
          >
            <span>Xem toàn bộ danh mục</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {COLLECTIONS.map((col, idx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group relative flex flex-col border border-[#E5E2DC] bg-[#F7F6F2] overflow-hidden hover:border-[#A68A5B] transition-colors duration-300"
            >
              <Link to={`/collections?category=${col.id}`} className="block aspect-[3/4] overflow-hidden bg-[#EFECE6]">
                <img
                  src={col.image}
                  alt={col.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#A68A5B]">
                    {col.subtitle}
                  </p>
                  <h3 className="font-serif text-xl text-[#171717] mt-1">
                    {col.title}
                  </h3>
                  <p className="text-xs text-[#66635E] mt-2 leading-relaxed line-clamp-2">
                    {col.description}
                  </p>
                </div>
                <Link
                  to={`/collections?category=${col.id}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#171717] group-hover:text-[#A68A5B] font-medium transition-colors"
                >
                  <span>Khám phá</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. PRODUCT SHOWCASE */}
      <section className="border-t border-[#E5E2DC] bg-[#EFECE6]/45 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B] font-medium">
                The Collector's Vault
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#171717] mt-2">
                Signature Timepieces
              </h2>
            </div>

            {/* Category Quick Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'Tất cả (8)' },
                { id: 'men', label: "Men's" },
                { id: 'women', label: "Women's" },
                { id: 'luxury', label: 'Luxury' },
                { id: 'sport', label: 'Sport' },
                { id: 'automatic', label: 'Automatic' },
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as 'all' | WatchCategory)}
                    className={`px-4 py-2 text-[11px] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#171717] text-[#F7F6F2] border-[#171717]'
                        : 'bg-[#F7F6F2] text-[#222222] border-[#E5E2DC] hover:border-[#A68A5B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {showcasedWatches.map((watch, idx) => (
              <WatchCard key={watch.id} watch={watch} index={idx} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/collections"
              className="inline-flex items-center gap-3 px-8 py-4 border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#F7F6F2] text-xs uppercase tracking-[0.2em] transition-colors duration-300"
            >
              <span>Xem toàn bộ {WATCHES.length} tuyệt tác & Bộ lọc nâng cao</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. ABOUT US HERITAGE SPLIT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 relative"
          >
            <div className="aspect-[4/3] overflow-hidden border border-[#E5E2DC] bg-[#EFECE6]">
              <img
                src="/images/about-atelier.jpg"
                alt="Chronos Watches Swiss Atelier"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#171717] text-[#F7F6F2] px-7 py-5 border border-[#A68A5B]/40">
              <p className="font-serif text-3xl text-[#A68A5B]">1998</p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#E5E2DC]/80 mt-1">
                Established Heritage
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B] font-medium">
              About Chronos Watches
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#171717] leading-tight">
              Di sản cơ khí & Nghệ thuật tuyển chọn độc bản
            </h2>
            <p className="text-sm sm:text-base text-[#66635E] leading-relaxed">
              Từ phòng kiểm định chuẩn Geneva đến hai salon đẳng cấp tại trung tâm Sài Gòn và Hà Nội, Chronos Watches được sáng lập bởi những nhà sưu tầm đam mê giá trị trường tồn của đồng hồ cơ khí.
            </p>
            <p className="text-sm text-[#66635E] leading-relaxed">
              Chúng tôi không đơn thuần phân phối đồng hồ xa xỉ — mỗi tuyệt tác của Rolex, Patek Philippe, Omega, Cartier hay Jaeger-LeCoultre đều được thẩm định nghiêm ngặt về độ nguyên bản, sai số và lịch sử chế tác trước khi trao tận tay chủ nhân mới.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[#E5E2DC]">
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-[#171717]">18+</p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#66635E] mt-1">
                  Bước kiểm định
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-[#171717]">5 Năm</p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#66635E] mt-1">
                  Bảo hành quốc tế
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-[#171717]">100%</p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#66635E] mt-1">
                  Chính hãng Thụy Sĩ
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#171717] hover:text-[#A68A5B] font-semibold transition-colors"
              >
                <span>Khám phá câu chuyện thương hiệu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="border-y border-[#E5E2DC] bg-[#F7F6F2] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B] font-medium">
              The Chronos Standard
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#171717] mt-2">
              Why Discerning Collectors Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-7 border border-[#E5E2DC] bg-[#EFECE6]/35 hover:border-[#A68A5B] transition-colors"
                >
                  <div className="w-11 h-11 border border-[#A68A5B]/50 flex items-center justify-center text-[#A68A5B] mb-5">
                    <Icon className="w-5 h-5" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-serif text-xl text-[#171717] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#66635E] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B] font-medium">
              Client Testimonials
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#171717] mt-2">
              Voices From Our Collectors
            </h2>
          </div>
          <p className="text-xs text-[#66635E]">
            Đánh giá trung bình <strong className="text-[#171717]">4.9 / 5.0</strong> từ khách hàng đã sở hữu
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CUSTOMER_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="p-7 border border-[#E5E2DC] bg-[#F7F6F2] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-[#A68A5B] text-[#A68A5B]"
                    />
                  ))}
                </div>
                <p className="text-sm text-[#222222] leading-relaxed italic font-serif text-lg">
                  "{review.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5E2DC]">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#171717]">
                  {review.author}
                </p>
                <p className="text-[11px] text-[#66635E] mt-1">
                  {review.location} · Đã sở hữu {review.watchName}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. NEWSLETTER */}
      <section className="border-t border-[#E5E2DC] bg-[#EFECE6] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B] font-medium">
            Private Dispatch
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#171717] mt-2">
            Đăng ký nhận thông tin bộ sưu tập giới hạn
          </h2>
          <p className="text-sm text-[#66635E] mt-3 max-w-xl mx-auto leading-relaxed">
            Nhận thư mời tham dự triển lãm đồng hồ kín và ưu tiên tiếp cận các phiên bản hiếm vừa cập bến salon Chronos Watches.
          </p>

          {newsletterEmail ? (
            <div className="mt-8 inline-flex items-center gap-2.5 px-6 py-4 bg-[#171717] text-[#F7F6F2] text-xs tracking-wide">
              <CheckCircle2 className="w-4 h-4 text-[#A68A5B]" />
              <span>
                Đã đăng ký nhận bản tin với email <strong>{newsletterEmail}</strong>
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="mt-8 max-w-lg mx-auto"
              noValidate
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Nhập email của quý khách..."
                  aria-label="Email đăng ký nhận bản tin"
                  className="flex-1 bg-[#F7F6F2] border border-[#E5E2DC] focus:border-[#171717] px-4 py-3.5 text-sm text-[#171717] placeholder:text-[#66635E]/70 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#171717] text-[#F7F6F2] text-xs uppercase tracking-[0.2em] hover:bg-[#A68A5B] transition-colors cursor-pointer shrink-0"
                >
                  Đăng ký
                </button>
              </div>
              {emailError && (
                <p className="text-xs text-red-700 mt-2 text-left">{emailError}</p>
              )}
            </form>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
