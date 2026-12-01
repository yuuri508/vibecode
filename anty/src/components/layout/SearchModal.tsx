import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { WATCHES } from '../../data/watches';
import { useStore } from '../../store/useStore';
import { formatVND } from '../../utils/format';

const QUICK_TAGS = ['Rolex', 'Patek Philippe', 'Cartier', 'Moonwatch', 'Rose Gold', 'Diver'];

export function SearchModal() {
  const isSearchOpen = useStore((s) => s.isSearchOpen);
  const setSearchOpen = useStore((s) => s.setSearchOpen);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
    setQuery('');
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return WATCHES.slice(0, 4);
    return WATCHES.filter(
      (w) =>
        w.name.toLowerCase().includes(q) ||
        w.brand.toLowerCase().includes(q) ||
        w.reference.toLowerCase().includes(q) ||
        w.shortDescription.toLowerCase().includes(q) ||
        w.specs.caseMaterial.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate(`/collections?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-[#171717]/50 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="relative bg-[#F7F6F2] border-b border-[#E5E2DC] shadow-2xl"
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <form onSubmit={handleSubmit} className="relative flex items-center border-b border-[#171717] pb-3">
                <Search className="w-5 h-5 text-[#A68A5B] shrink-0 mr-3" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm kiếm theo tên đồng hồ, thương hiệu, mã tham chiếu..."
                  className="w-full bg-transparent text-base sm:text-lg text-[#171717] placeholder:text-[#66635E]/70 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-xs uppercase tracking-widest text-[#66635E] hover:text-[#171717] mr-3 cursor-pointer"
                  >
                    Xóa
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Đóng tìm kiếm"
                  className="p-1.5 text-[#171717] hover:text-[#A68A5B] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>

              {/* Quick Tags */}
              <div className="flex flex-wrap items-center gap-2 mt-4">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#66635E] mr-2">
                  Gợi ý:
                </span>
                {QUICK_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1 text-xs border border-[#E5E2DC] hover:border-[#A68A5B] text-[#222222] hover:text-[#A68A5B] transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {/* Live Results */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#66635E]">
                    {query.trim()
                      ? `Kết quả phù hợp (${results.length})`
                      : 'Tuyệt tác nổi bật'}
                  </p>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#171717] hover:text-[#A68A5B] transition-colors cursor-pointer"
                  >
                    <span>Xem tất cả trong Collections</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {results.length === 0 ? (
                  <p className="text-sm text-[#66635E] py-6">
                    Không tìm thấy mẫu đồng hồ nào khớp với "{query}". Hãy thử từ khóa khác như Rolex, Cartier hoặc Automatic.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {results.slice(0, 4).map((watch) => (
                      <Link
                        key={watch.id}
                        to={`/product/${watch.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="group flex items-center gap-3 p-2.5 border border-[#E5E2DC] hover:border-[#A68A5B] bg-[#F7F6F2] transition-colors"
                      >
                        <img
                          src={watch.images[0]}
                          alt={watch.name}
                          className="w-16 h-16 object-cover bg-[#F2EFE9] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-[10px] uppercase tracking-[0.18em] text-[#A68A5B]">
                            {watch.brand}
                          </p>
                          <p className="font-serif text-base text-[#171717] group-hover:text-[#A68A5B] truncate">
                            {watch.name}
                          </p>
                          <p className="text-xs font-medium text-[#222222] mt-0.5">
                            {formatVND(watch.salePrice ?? watch.price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
