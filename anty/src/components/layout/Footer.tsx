import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';

export function Footer() {
  const addToast = useStore((s) => s.addToast);

  const handleCopyContact = (label: string, value: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => undefined);
    }
    addToast({
      title: `Đã sao chép ${label}`,
      description: value,
      type: 'info',
    });
  };

  return (
    <footer className="bg-[#171717] text-[#E5E2DC] border-t border-[#2E2D2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <p className="font-serif text-2xl tracking-[0.22em] text-[#F7F6F2]">
                CHRONOS
              </p>
              <p className="text-[10px] tracking-[0.36em] uppercase text-[#A68A5B] mt-1">
                WATCHES · GENÈVE & SAIGON
              </p>
            </div>
            <p className="text-xs text-[#E5E2DC]/75 leading-relaxed max-w-xs">
              Nhà tuyển chọn và phân phối đồng hồ cơ khí cao cấp chuẩn mực Thụy Sĩ. Mỗi tuyệt tác là một di sản chế tác được bảo chứng trọn đời.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Chronos Watches Instagram"
                className="w-9 h-9 border border-[#E5E2DC]/20 flex items-center justify-center hover:border-[#A68A5B] hover:text-[#A68A5B] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => handleCopyContact('Email Concierge', 'concierge@chronoswatches.vn')}
                aria-label="Sao chép email liên hệ"
                className="w-9 h-9 border border-[#E5E2DC]/20 flex items-center justify-center hover:border-[#A68A5B] hover:text-[#A68A5B] transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#A68A5B] font-semibold mb-5">
              Collections
            </h3>
            <ul className="space-y-3 text-xs text-[#E5E2DC]/80">
              <li>
                <Link to="/collections?category=men" className="hover:text-[#F7F6F2] transition-colors">
                  Men's Watches
                </Link>
              </li>
              <li>
                <Link to="/collections?category=women" className="hover:text-[#F7F6F2] transition-colors">
                  Women's Watches
                </Link>
              </li>
              <li>
                <Link to="/collections?category=luxury" className="hover:text-[#F7F6F2] transition-colors">
                  Haute Horlogerie & Luxury
                </Link>
              </li>
              <li>
                <Link to="/collections?category=sport" className="hover:text-[#F7F6F2] transition-colors">
                  Sport & Diver Watches
                </Link>
              </li>
              <li>
                <Link to="/collections?category=automatic" className="hover:text-[#F7F6F2] transition-colors">
                  Automatic Movements
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & Maison */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#A68A5B] font-semibold mb-5">
              Client Services
            </h3>
            <ul className="space-y-3 text-xs text-[#E5E2DC]/80">
              <li>
                <Link to="/policy/authenticity" className="hover:text-[#F7F6F2] transition-colors">
                  Chứng nhận chính hãng Thụy Sĩ
                </Link>
              </li>
              <li>
                <Link to="/policy/warranty" className="hover:text-[#F7F6F2] transition-colors">
                  Chính sách bảo hành 5 năm
                </Link>
              </li>
              <li>
                <Link to="/policy/delivery" className="hover:text-[#F7F6F2] transition-colors">
                  Giao hàng bảo mật & Bảo hiểm
                </Link>
              </li>
              <li>
                <Link to="/policy/returns" className="hover:text-[#F7F6F2] transition-colors">
                  Chính sách đổi trả & Thu đổi
                </Link>
              </li>
              <li>
                <Link to="/about" className="inline-flex items-center gap-1 hover:text-[#F7F6F2] transition-colors">
                  <span>Đặt lịch tư vấn Private Salon</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Boutiques & Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#A68A5B] font-semibold mb-5">
              Flagship Salons
            </h3>
            <div className="space-y-4 text-xs text-[#E5E2DC]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A68A5B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#F7F6F2] font-medium">Saigon Flagship</p>
                  <p className="text-[#E5E2DC]/70 mt-0.5">88 Đồng Khởi, Quận 1, TP. HCM</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A68A5B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#F7F6F2] font-medium">Hanoi Private Salon</p>
                  <p className="text-[#E5E2DC]/70 mt-0.5">24 Tràng Tiền, Hoàn Kiếm, Hà Nội</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopyContact('Hotline Concierge', '+84 28 3822 8899')}
                className="flex items-center gap-2.5 hover:text-[#A68A5B] transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#A68A5B] shrink-0" />
                <span>+84 28 3822 8899 (09:00 – 21:00)</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#E5E2DC]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#E5E2DC]/55">
          <p>© 2026 CHRONOS WATCHES. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase">
            Timeless Elegance, Built To Last
          </p>
        </div>
      </div>
    </footer>
  );
}
