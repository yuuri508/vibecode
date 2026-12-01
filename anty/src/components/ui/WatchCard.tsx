import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Watch } from '../../types/watch';
import { formatVND, getDiscountPercent } from '../../utils/format';
import { useStore } from '../../store/useStore';

interface WatchCardProps {
  watch: Watch;
  index?: number;
}

export function WatchCard({ watch, index = 0 }: WatchCardProps) {
  const wishlist = useStore((s) => s.wishlist);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const addToCart = useStore((s) => s.addToCart);

  const isWishlisted = wishlist.includes(watch.id);
  const discount = getDiscountPercent(watch.price, watch.salePrice);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      className="group relative flex flex-col bg-[#F7F6F2] border border-[#E5E2DC] hover:border-[#A68A5B]/70 transition-colors duration-300"
    >
      {/* Image Stage */}
      <div className="relative aspect-square overflow-hidden bg-[#F2EFE9]">
        <Link to={`/product/${watch.slug}`} className="block w-full h-full">
          <img
            src={watch.images[0]}
            alt={`${watch.brand} ${watch.name}`}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {watch.isNew && (
            <span className="bg-[#171717] text-[#F7F6F2] text-[10px] tracking-[0.18em] uppercase px-2.5 py-1">
              New
            </span>
          )}
          {discount && (
            <span className="bg-[#A68A5B] text-[#F7F6F2] text-[10px] tracking-[0.14em] uppercase px-2.5 py-1">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(watch.id)}
          aria-label={isWishlisted ? 'Bỏ khỏi yêu thích' : 'Thêm vào yêu thích'}
          className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center border transition-all duration-200 cursor-pointer ${
            isWishlisted
              ? 'bg-[#171717] border-[#171717] text-[#A68A5B]'
              : 'bg-[#F7F6F2]/90 border-[#E5E2DC] text-[#222222] hover:border-[#171717]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#A68A5B]' : ''}`} />
        </button>
      </div>

      {/* Info Body */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#A68A5B] font-medium">
            {watch.brand}
          </span>
          <div className="flex items-center gap-1 text-xs text-[#66635E]">
            <Star className="w-3.5 h-3.5 fill-[#A68A5B] text-[#A68A5B]" />
            <span className="font-medium text-[#222222]">{watch.rating.toFixed(1)}</span>
            <span>({watch.reviewCount})</span>
          </div>
        </div>

        <Link
          to={`/product/${watch.slug}`}
          className="font-serif text-xl leading-snug text-[#171717] group-hover:text-[#A68A5B] transition-colors line-clamp-1"
        >
          {watch.name}
        </Link>

        <p className="text-xs text-[#66635E] mt-1 line-clamp-2 leading-relaxed">
          {watch.specs.caseSize} · {watch.specs.movement.split('(')[0].trim()}
        </p>

        {/* Price + Add to Cart */}
        <div className="mt-auto pt-4 border-t border-[#E5E2DC] flex items-end justify-between gap-3">
          <div>
            {watch.salePrice ? (
              <div className="flex flex-col">
                <span className="text-xs text-[#66635E] line-through">
                  {formatVND(watch.price)}
                </span>
                <span className="text-sm font-semibold text-[#171717]">
                  {formatVND(watch.salePrice)}
                </span>
              </div>
            ) : (
              <span className="text-sm font-semibold text-[#171717]">
                {formatVND(watch.price)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={watch.stock === 0}
            onClick={() => addToCart(watch.id, 1, false)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#171717] text-[#F7F6F2] text-[11px] uppercase tracking-[0.14em] hover:bg-[#A68A5B] transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{watch.stock === 0 ? 'Hết hàng' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
