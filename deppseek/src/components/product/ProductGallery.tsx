import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { cn } from '../../lib/utils'
import { SmartImage } from '../ui/SmartImage'

interface ProductGalleryProps {
  images: string[]
  name: string
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  useLockBodyScroll(lightboxOpen)

  const goTo = useCallback(
    (index: number) => setActive((index + images.length) % images.length),
    [images.length],
  )

  useEffect(() => {
    if (!lightboxOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false)
      if (event.key === 'ArrowRight') goTo(active + 1)
      if (event.key === 'ArrowLeft') goTo(active - 1)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active, goTo, lightboxOpen])

  return (
    <div>
      <div className="grid gap-3 lg:grid-cols-[76px_1fr] lg:gap-4">
        <div className="order-2 flex gap-2 overflow-x-auto pb-1 no-scrollbar lg:order-1 lg:flex-col lg:overflow-visible lg:pb-0">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`View ${name}, image ${index + 1} of ${images.length}`}
              aria-current={active === index}
              className={cn(
                'relative aspect-[4/5] w-[68px] shrink-0 overflow-hidden border transition-all duration-300 sm:w-20 lg:w-full',
                active === index
                  ? 'border-ink opacity-100'
                  : 'border-transparent opacity-50 hover:opacity-85',
              )}
            >
              <SmartImage
                src={image}
                alt=""
                sizes="80px"
                className="h-full w-full"
              />
            </button>
          ))}
        </div>

        <div className="order-1 lg:order-2">
          <div className="group relative aspect-[4/5] overflow-hidden bg-stone">
            <AnimatePresence mode="wait" initial={false}>
              <motion.button
                key={images[active]}
                type="button"
                onClick={() => setLightboxOpen(true)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 block h-full w-full cursor-zoom-in"
                aria-label={`Open enlarged image of ${name}`}
              >
                <SmartImage
                  src={images[active]}
                  alt={`${name} — gallery image ${active + 1}`}
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
                />
              </motion.button>
            </AnimatePresence>

            <div className="pointer-events-none absolute left-4 top-4 bg-canvas/85 px-2.5 py-1 text-[0.55rem] font-medium uppercase tracking-[0.18em] text-ink backdrop-blur">
              {String(active + 1).padStart(2, '0')} /{' '}
              {String(images.length).padStart(2, '0')}
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Expand image"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-ink/10 bg-canvas/80 text-ink backdrop-blur transition-colors hover:bg-canvas"
            >
              <Expand size={14} strokeWidth={1.4} />
            </button>

            <div className="absolute bottom-4 right-4 flex gap-2">
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                aria-label="Previous image"
                className="flex h-10 w-10 items-center justify-center border border-ink/10 bg-canvas/85 text-ink backdrop-blur transition-colors hover:bg-ink hover:text-canvas"
              >
                <ArrowLeft size={15} strokeWidth={1.4} />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                aria-label="Next image"
                className="flex h-10 w-10 items-center justify-center border border-ink/10 bg-canvas/85 text-ink backdrop-blur transition-colors hover:bg-ink hover:text-canvas"
              >
                <ArrowRight size={15} strokeWidth={1.4} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {lightboxOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="fixed inset-0 z-[1100] flex flex-col bg-night/97 text-cream backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-label={`${name} enlarged gallery`}
              onClick={() => setLightboxOpen(false)}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-8">
                <p className="text-[0.62rem] font-medium uppercase tracking-[0.2em] text-cream/60">
                  {name} · {String(active + 1).padStart(2, '0')} /{' '}
                  {String(images.length).padStart(2, '0')}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close enlarged gallery"
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-cream/80 transition-colors hover:bg-cream hover:text-ink"
                >
                  <X size={18} strokeWidth={1.4} />
                </button>
              </div>

              <div
                className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-10"
                onClick={(event) => event.stopPropagation()}
              >
                <motion.img
                  key={images[active]}
                  src={images[active]}
                  alt={`${name} — enlarged view ${active + 1}`}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="max-h-full max-w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => goTo(active - 1)}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/15 bg-night/40 text-cream backdrop-blur transition-colors hover:bg-cream hover:text-ink sm:left-6"
                >
                  <ArrowLeft size={17} strokeWidth={1.3} />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(active + 1)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/15 bg-night/40 text-cream backdrop-blur transition-colors hover:bg-cream hover:text-ink sm:right-6"
                >
                  <ArrowRight size={17} strokeWidth={1.3} />
                </button>
              </div>

              <div
                className="flex justify-center gap-2 border-t border-white/10 px-5 py-4"
                onClick={(event) => event.stopPropagation()}
              >
                {images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Go to image ${index + 1}`}
                    className={cn(
                      'h-14 w-11 overflow-hidden border transition-opacity',
                      active === index
                        ? 'border-gold opacity-100'
                        : 'border-transparent opacity-45 hover:opacity-80',
                    )}
                  >
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  )
}
