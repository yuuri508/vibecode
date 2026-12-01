import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  ZoomIn,
  X,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { WATCHES } from '../data/watches';
import { formatVND, getDiscountPercent } from '../utils/format';
import { useStore } from '../store/useStore';
import { WatchCard } from '../components/ui/WatchCard';
import { PageTransition } from '../components/layout/PageTransition';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const watch = WATCHES.find((w) => w.slug === slug);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoomOpen, setZoomOpen] = useState(false);

  const wishlist = useStore((s) => s.wishlist);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const addToCart = useStore((s) => s.addToCart);

  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
  }, [slug]);

  if (!watch) {
    return (
      <PageTransition>
        <div className="max-w-3xl mx-auto px-4 py-28 text-center">
          <h1 className="font-serif text-4xl text-[#171717]">
            Không tìm thấy sản phẩm
          </h1>
          <p className="text-sm text-[#66635E] mt-3">
            Tuyệt tác bạn đang tìm không tồn tại hoặc đã được chuyển khỏi bộ sưu tập.
          </p>
          <Link
            to="/collections"
            className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 bg-[#171717] text-[#F7F6F2] text-xs uppercase tracking-[0.18em] hover:bg-[#A68A5B] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại Collections</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  const isWishlisted = wishlist.includes(watch.id);
  const discount = getDiscountPercent(watch.price, watch.salePrice);
  const relatedWatches = WATCHES.filter(
    (w) =>
      w.id !== watch.id &&
      (w.brand === watch.brand ||
        w.categories.some((c) => watch.categories.includes(c)))
  ).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(watch.id, quantity, true);
  };

  const handleBuyNow = () => {
    const ok = addToCart(watch.id, quantity, false);
    if (ok) navigate('/checkout');
  };

  const specRows = [
    { label: 'Thương hiệu & Mã Ref', value: `${watch.brand} · ${watch.reference}` },
    { label: 'Chất liệu vỏ', value: watch.specs.caseMaterial },
    { label: 'Chất liệu dây', value: watch.specs.strapMaterial },
    { label: 'Loại bộ máy', value: watch.specs.movement },
    { label: 'Caliber & Dự trữ cót', value: `${watch.specs.caliber} (${watch.specs.powerReserve})` },
    { label: 'Khả năng chống nước', value: watch.specs.waterResistance },
    { label: 'Kích thước mặt đồng hồ', value: watch.specs.caseSize },
    { label: 'Mặt kính', value: watch.specs.crystal },
  ];

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#66635E] mb-8">
          <Link to="/" className="hover:text-[#171717] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/collections" className="hover:text-[#171717] transition-colors">
            Collections
          </Link>
          <span>/</span>
          <span className="text-[#171717] font-medium truncate">{watch.name}</span>
        </nav>

        {/* Product Top Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square bg-[#F2EFE9] border border-[#E5E2DC] overflow-hidden group">
              <img
                src={watch.images[selectedImage]}
                alt={`${watch.brand} ${watch.name}`}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Phóng to hình ảnh"
                className="absolute bottom-4 right-4 w-10 h-10 bg-[#F7F6F2]/90 border border-[#E5E2DC] flex items-center justify-center text-[#171717] hover:border-[#A68A5B] hover:text-[#A68A5B] transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              {discount && (
                <span className="absolute top-4 left-4 bg-[#A68A5B] text-[#F7F6F2] text-xs uppercase tracking-[0.16em] px-3 py-1">
                  -{discount}%
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {watch.images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square bg-[#F2EFE9] border overflow-hidden transition-all cursor-pointer ${
                    selectedImage === i
                      ? 'border-[#171717] ring-1 ring-[#171717]'
                      : 'border-[#E5E2DC] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${watch.name} view ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Info & Purchase Actions */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.26em] text-[#A68A5B] font-semibold">
                {watch.brand} · {watch.reference}
              </span>
              <div className="flex items-center gap-1.5 text-xs">
                <Star className="w-4 h-4 fill-[#A68A5B] text-[#A68A5B]" />
                <span className="font-semibold text-[#171717]">{watch.rating.toFixed(1)}</span>
                <span className="text-[#66635E]">({watch.reviewCount} đánh giá)</span>
              </div>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#171717] mt-3 leading-tight">
              {watch.name}
            </h1>

            {/* Price */}
            <div className="mt-5 pb-6 border-b border-[#E5E2DC]">
              {watch.salePrice ? (
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl sm:text-3xl font-semibold text-[#171717]">
                    {formatVND(watch.salePrice)}
                  </span>
                  <span className="text-base text-[#66635E] line-through">
                    {formatVND(watch.price)}
                  </span>
                </div>
              ) : (
                <span className="text-2xl sm:text-3xl font-semibold text-[#171717]">
                  {formatVND(watch.price)}
                </span>
              )}

              <div className="flex items-center gap-2 mt-3 text-xs">
                <Check className="w-4 h-4 text-[#A68A5B]" />
                <span className="text-[#222222]">
                  Tình trạng:{' '}
                  <strong className="text-[#171717]">
                    {watch.stock > 0
                      ? `Còn ${watch.stock} chiếc trong kho`
                      : 'Tạm hết hàng'}
                  </strong>
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="py-6 border-b border-[#E5E2DC] space-y-3">
              <p className="text-sm text-[#222222] leading-relaxed font-medium">
                {watch.shortDescription}
              </p>
              <p className="text-sm text-[#66635E] leading-relaxed">
                {watch.description}
              </p>
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="py-6 space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-xs uppercase tracking-[0.18em] text-[#66635E]">
                  Số lượng:
                </span>
                <div className="inline-flex items-center border border-[#E5E2DC] bg-[#F7F6F2]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Giảm số lượng"
                    className="w-10 h-10 flex items-center justify-center text-[#171717] hover:bg-[#EFECE6] disabled:opacity-35 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-12 text-center text-sm font-medium text-[#171717]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(watch.stock, q + 1))}
                    disabled={quantity >= watch.stock}
                    aria-label="Tăng số lượng"
                    className="w-10 h-10 flex items-center justify-center text-[#171717] hover:bg-[#EFECE6] disabled:opacity-35 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  disabled={watch.stock === 0}
                  onClick={handleAddToCart}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-[#F7F6F2] text-xs font-semibold uppercase tracking-[0.2em] transition-colors disabled:opacity-40 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  disabled={watch.stock === 0}
                  onClick={handleBuyNow}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#171717] hover:bg-[#A68A5B] text-[#F7F6F2] text-xs font-semibold uppercase tracking-[0.2em] transition-colors disabled:opacity-40 cursor-pointer"
                >
                  <span>Buy Now</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(watch.id)}
                  aria-label={isWishlisted ? 'Bỏ yêu thích' : 'Lưu vào yêu thích'}
                  className={`w-full sm:w-14 h-12 sm:h-auto border flex items-center justify-center transition-colors cursor-pointer ${
                    isWishlisted
                      ? 'bg-[#171717] border-[#171717] text-[#A68A5B]'
                      : 'border-[#E5E2DC] text-[#171717] hover:border-[#171717]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#A68A5B]' : ''}`} />
                </button>
              </div>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-[#EFECE6]/65 border border-[#E5E2DC] text-xs text-[#222222]">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#A68A5B] shrink-0" />
                <span>Bảo hành quốc tế 5 năm & Fullbox</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-[#A68A5B] shrink-0" />
                <span>Miễn phí giao hàng bảo hiểm 100%</span>
              </div>
            </div>

            {/* Technical Specs Table */}
            <div className="mt-8">
              <h2 className="font-serif text-2xl text-[#171717] mb-4">
                Thông số kỹ thuật
              </h2>
              <div className="border-t border-[#E5E2DC]">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 sm:grid-cols-12 py-3 border-b border-[#E5E2DC] text-xs sm:text-sm gap-1"
                  >
                    <span className="sm:col-span-5 text-[#66635E]">{row.label}</span>
                    <span className="sm:col-span-7 text-[#171717] font-medium">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedWatches.length > 0 && (
          <section className="mt-20 pt-16 border-t border-[#E5E2DC]">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#A68A5B] font-medium">
                  You May Also Admire
                </p>
                <h2 className="font-serif text-3xl text-[#171717] mt-1">
                  Related Timepieces
                </h2>
              </div>
              <Link
                to="/collections"
                className="text-xs uppercase tracking-[0.18em] text-[#171717] hover:text-[#A68A5B] transition-colors"
              >
                Xem thêm
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedWatches.map((item, idx) => (
                <WatchCard key={item.id} watch={item} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-50 bg-[#171717]/90 flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Đóng ảnh phóng to"
              className="absolute top-5 right-5 w-10 h-10 bg-[#F7F6F2] text-[#171717] flex items-center justify-center hover:bg-[#A68A5B] hover:text-[#F7F6F2] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={watch.images[selectedImage]}
              alt={watch.name}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-full object-contain bg-[#F2EFE9] cursor-default"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
