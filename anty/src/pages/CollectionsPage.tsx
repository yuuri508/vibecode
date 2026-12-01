import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { BRANDS, COLLECTIONS, WATCHES } from '../data/watches';
import { WatchCard } from '../components/ui/WatchCard';
import { SkeletonCard } from '../components/ui/SkeletonCard';
import { PageTransition } from '../components/layout/PageTransition';
import { PriceRangeOption, SortOption, WatchBrand, WatchCategory } from '../types/watch';

const PRICE_RANGES: { id: PriceRangeOption; label: string }[] = [
  { id: 'all', label: 'Tất cả mức giá' },
  { id: 'under_250', label: 'Dưới 250 triệu ₫' },
  { id: '250_500', label: '250 – 500 triệu ₫' },
  { id: '500_1000', label: '500 triệu – 1 tỷ ₫' },
  { id: 'over_1000', label: 'Trên 1 tỷ ₫' },
];

export function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = (searchParams.get('category') as WatchCategory | 'all') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<WatchCategory | 'all'>(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState<WatchBrand | 'all'>('all');
  const [priceRange, setPriceRange] = useState<PriceRangeOption>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [isLoading, setIsLoading] = useState(false);

  // Sync URL query params when navigating via Header links (e.g., Men, Women, Search)
  useEffect(() => {
    const cat = (searchParams.get('category') as WatchCategory | 'all') || 'all';
    const q = searchParams.get('q') || '';
    setSelectedCategory(cat);
    if (q !== searchQuery) setSearchQuery(q);
  }, [searchParams]);

  // Brief realistic loading skeleton feedback when filters change
  const triggerFilterTransition = (fn: () => void) => {
    setIsLoading(true);
    fn();
    setTimeout(() => setIsLoading(false), 180);
  };

  const handleCategoryChange = (cat: WatchCategory | 'all') => {
    triggerFilterTransition(() => {
      setSelectedCategory(cat);
      const next = new URLSearchParams(searchParams);
      if (cat === 'all') next.delete('category');
      else next.set('category', cat);
      setSearchParams(next, { replace: true });
    });
  };

  const resetFilters = () => {
    triggerFilterTransition(() => {
      setSearchQuery('');
      setSelectedCategory('all');
      setSelectedBrand('all');
      setPriceRange('all');
      setSortBy('featured');
      setSearchParams({}, { replace: true });
    });
  };

  const filteredWatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = WATCHES.filter((w) => {
      const effectivePrice = w.salePrice ?? w.price;

      if (q) {
        const hit =
          w.name.toLowerCase().includes(q) ||
          w.brand.toLowerCase().includes(q) ||
          w.reference.toLowerCase().includes(q) ||
          w.shortDescription.toLowerCase().includes(q);
        if (!hit) return false;
      }

      if (selectedCategory !== 'all' && !w.categories.includes(selectedCategory)) {
        return false;
      }

      if (selectedBrand !== 'all' && w.brand !== selectedBrand) {
        return false;
      }

      if (priceRange === 'under_250' && effectivePrice >= 250000000) return false;
      if (
        priceRange === '250_500' &&
        (effectivePrice < 250000000 || effectivePrice > 500000000)
      )
        return false;
      if (
        priceRange === '500_1000' &&
        (effectivePrice <= 500000000 || effectivePrice > 1000000000)
      )
        return false;
      if (priceRange === 'over_1000' && effectivePrice <= 1000000000) return false;

      return true;
    });

    return [...matches].sort((a, b) => {
      const priceA = a.salePrice ?? a.price;
      const priceB = b.salePrice ?? b.price;
      if (sortBy === 'price_asc') return priceA - priceB;
      if (sortBy === 'price_desc') return priceB - priceA;
      if (sortBy === 'newest') return b.releaseYear - a.releaseYear;
      // featured
      return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
    });
  }, [searchQuery, selectedCategory, selectedBrand, priceRange, sortBy]);

  const activeCategoryMeta = COLLECTIONS.find((c) => c.id === selectedCategory);
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedBrand !== 'all' ||
    priceRange !== 'all';

  return (
    <PageTransition>
      {/* Banner */}
      <section className="border-b border-[#E5E2DC] bg-[#EFECE6]/50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B] font-medium">
            Chronos Curated Catalog
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#171717] mt-2">
            {activeCategoryMeta ? activeCategoryMeta.title : 'All Collections'}
          </h1>
          <p className="text-sm text-[#66635E] mt-3 max-w-2xl leading-relaxed">
            {activeCategoryMeta
              ? activeCategoryMeta.description
              : 'Khám phá toàn bộ bộ sưu tập đồng hồ cao cấp từ các nhà chế tác danh tiếng hàng đầu Thụy Sĩ.'}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {/* Search & Filter Controls */}
        <div className="border border-[#E5E2DC] bg-[#F7F6F2] p-5 sm:p-6 mb-10 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search input */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-[#A68A5B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tên đồng hồ, thương hiệu, mã Ref..."
                aria-label="Tìm kiếm đồng hồ"
                className="w-full bg-[#EFECE6]/50 border border-[#E5E2DC] focus:border-[#171717] pl-10 pr-9 py-2.5 text-sm text-[#171717] placeholder:text-[#66635E]/70 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa từ khóa"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#66635E] hover:text-[#171717] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Brand select */}
            <div className="md:col-span-3">
              <select
                value={selectedBrand}
                onChange={(e) =>
                  triggerFilterTransition(() =>
                    setSelectedBrand(e.target.value as WatchBrand | 'all')
                  )
                }
                aria-label="Lọc theo thương hiệu"
                className="w-full bg-[#EFECE6]/50 border border-[#E5E2DC] focus:border-[#171717] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none cursor-pointer"
              >
                <option value="all">Tất cả thương hiệu</option>
                {BRANDS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Price select */}
            <div className="md:col-span-2">
              <select
                value={priceRange}
                onChange={(e) =>
                  triggerFilterTransition(() =>
                    setPriceRange(e.target.value as PriceRangeOption)
                  )
                }
                aria-label="Lọc theo mức giá"
                className="w-full bg-[#EFECE6]/50 border border-[#E5E2DC] focus:border-[#171717] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none cursor-pointer"
              >
                {PRICE_RANGES.map((range) => (
                  <option key={range.id} value={range.id}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort select */}
            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) =>
                  triggerFilterTransition(() => setSortBy(e.target.value as SortOption))
                }
                aria-label="Sắp xếp"
                className="w-full bg-[#EFECE6]/50 border border-[#E5E2DC] focus:border-[#171717] px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none cursor-pointer"
              >
                <option value="featured">Nổi bật</option>
                <option value="newest">Mới nhất</option>
                <option value="price_asc">Giá tăng dần</option>
                <option value="price_desc">Giá giảm dần</option>
              </select>
            </div>
          </div>

          {/* Watch Type Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E5E2DC]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#66635E] mr-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#A68A5B]" />
                Loại đồng hồ:
              </span>
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className={`px-3.5 py-1.5 text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[#171717] text-[#F7F6F2] border-[#171717]'
                    : 'bg-transparent text-[#222222] border-[#E5E2DC] hover:border-[#A68A5B]'
                }`}
              >
                All
              </button>
              {COLLECTIONS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleCategoryChange(c.id)}
                  className={`px-3.5 py-1.5 text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    selectedCategory === c.id
                      ? 'bg-[#171717] text-[#F7F6F2] border-[#171717]'
                      : 'bg-transparent text-[#222222] border-[#E5E2DC] hover:border-[#A68A5B]'
                  }`}
                >
                  {c.title.replace(' Watches', '')}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs text-[#66635E]">
                Hiển thị <strong className="text-[#171717]">{filteredWatches.length}</strong> sản phẩm
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#A68A5B] hover:text-[#171717] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Đặt lại</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredWatches.length === 0 ? (
          <div className="border border-[#E5E2DC] bg-[#F7F6F2] py-20 px-6 text-center">
            <p className="font-serif text-3xl text-[#171717]">
              Không tìm thấy tuyệt tác phù hợp
            </p>
            <p className="text-sm text-[#66635E] mt-2 max-w-md mx-auto">
              Vui lòng thử điều chỉnh từ khóa tìm kiếm hoặc đặt lại bộ lọc để xem toàn bộ danh mục.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-7 py-3 bg-[#171717] text-[#F7F6F2] text-xs uppercase tracking-[0.18em] hover:bg-[#A68A5B] transition-colors cursor-pointer"
            >
              Xem tất cả đồng hồ
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredWatches.map((watch, idx) => (
              <WatchCard key={watch.id} watch={watch} index={idx} />
            ))}
          </div>
        )}
      </section>
    </PageTransition>
  );
}
