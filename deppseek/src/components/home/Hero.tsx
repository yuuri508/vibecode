import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getProductBySlug } from '../../data/products'
import { formatPrice } from '../../lib/utils'
import { ButtonLink } from '../ui/Button'
import { SmartImage } from '../ui/SmartImage'
import { Stars } from '../ui/Stars'

function RotationSeal() {
  const rawId = useId()
  const pathId = `seal-${rawId.replace(/:/g, '')}`

  return (
    <div
      aria-hidden="true"
      className="absolute -right-3 top-8 z-20 h-[112px] w-[112px] sm:-right-5 sm:top-10 sm:h-[132px] sm:w-[132px] lg:-right-8"
    >
      <div className="absolute inset-0 rounded-full border border-gold/40 bg-canvas/80 backdrop-blur-sm" />
      <svg viewBox="0 0 132 132" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path
            id={pathId}
            d="M 66,66 m -48,0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0"
            fill="none"
          />
        </defs>
        <text
          fill="currentColor"
          className="text-gold-deep"
          style={{ fontSize: '7.4px', letterSpacing: '0.26em', fontWeight: 500 }}
        >
          <textPath href={`#${pathId}`} startOffset="0">
            CHRONOS WATCHES · FINE TIMEPIECES · GENÈVE ·
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-serif text-[2rem] leading-none text-ink">C</span>
        <span className="mt-1 text-[0.36rem] uppercase tracking-[0.32em] text-muted">
          Est 1987
        </span>
      </div>
    </div>
  )
}

export function Hero() {
  const featured = getProductBySlug('nocturne-heritage-36')
  const reduceMotion = useReducedMotion()

  const motionProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
      }

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_18%,rgba(166,138,91,0.10),transparent_48%),radial-gradient(ellipse_at_92%_78%,rgba(166,138,91,0.08),transparent_42%)]"
      />
      <div className="container-x relative grid gap-14 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-20 lg:pt-16 xl:gap-12">
        <motion.div
          {...motionProps}
          className="relative z-10 lg:col-span-6 lg:pr-4 xl:col-span-5"
        >
          <p className="eyebrow">Maison Chronos · Genève</p>

          <h1 className="mt-6 font-serif text-[clamp(3.1rem,7.1vw,6.4rem)] uppercase leading-[0.88] tracking-[-0.025em] text-ink">
            Timeless
            <br />
            Elegance,
            <br />
            <em className="font-light capitalize italic tracking-[-0.035em] text-gold-deep">
              built to last.
            </em>
          </h1>

          <p className="mt-7 max-w-md text-[0.92rem] leading-7 text-muted sm:mt-8 sm:text-[0.98rem]">
            Five independent maisons. One exacting standard. Discover timepieces
            chosen for the way they are made — and the way they are lived in.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <ButtonLink to="/collections" size="lg">
              Explore collection
              <ArrowRight size={15} strokeWidth={1.4} />
            </ButtonLink>
            <Link to="/about" className="link-underline">
              Our story
              <ArrowUpRight size={13} strokeWidth={1.4} />
            </Link>
          </div>

          <div className="mt-11 grid max-w-md grid-cols-3 border-t border-line pt-5 sm:mt-14">
            {[
              { value: '05', label: 'Maisons' },
              { value: '10', label: 'References' },
              { value: '1987', label: 'Established' },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className={index > 0 ? 'border-l border-line pl-5' : 'pr-5'}
              >
                <p className="font-serif text-[1.6rem] leading-none text-ink">
                  {stat.value}
                </p>
                <p className="mt-2 text-[0.55rem] font-medium uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="relative lg:col-span-6 xl:col-span-7">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            transition={{ duration: 1.25, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative ml-3 sm:ml-6 lg:ml-10"
          >
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 top-6 w-full border border-gold/35 sm:-bottom-5 sm:-left-5 lg:-left-6"
            />
            <div className="relative aspect-[4/5] overflow-hidden bg-stone lg:aspect-[5/6]">
              <SmartImage
                src="/images/hero-timepiece.webp"
                alt="A Nocturne dress watch in rose gold resting on dark walnut"
                loading="eager"
                sizes="(max-width: 1024px) 92vw, 55vw"
                wrapperClassName="bg-stone"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/30 via-transparent to-transparent" />

              <p className="absolute bottom-6 right-5 hidden text-[0.54rem] font-medium uppercase tracking-[0.28em] text-cream/70 [writing-mode:vertical-rl] sm:block">
                Nocturne · The Héritage Collection
              </p>
            </div>

            <RotationSeal />

            {featured && (
              <motion.aside
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-8 left-2 z-20 w-[252px] border border-line/80 bg-cream/95 p-3.5 shadow-soft backdrop-blur-md sm:-bottom-10 sm:left-4 sm:w-[286px] sm:p-4"
              >
                <Link
                  to={`/product/${featured.slug}`}
                  className="group flex items-center gap-3.5"
                >
                  <span className="block h-[74px] w-[58px] shrink-0 overflow-hidden bg-stone">
                    <SmartImage
                      src={featured.images[0]}
                      alt={featured.name}
                      sizes="58px"
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.46rem] font-medium uppercase tracking-[0.2em] text-gold-deep">
                      Featured piece
                    </span>
                    <span className="mt-1 block font-serif text-[1.12rem] leading-tight text-ink transition-colors group-hover:text-gold-deep">
                      {featured.name}
                    </span>
                    <span className="mt-1.5 flex items-center gap-1.5">
                      <Stars rating={featured.rating} size={9} />
                      <span className="text-[0.5rem] tabular-nums text-muted">
                        {featured.rating}
                      </span>
                    </span>
                    <span className="price-tabular mt-1.5 block text-[0.66rem] text-ink/80">
                      {formatPrice(featured.price)}
                    </span>
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-ink/15 text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-canvas">
                    <ArrowUpRight size={12} strokeWidth={1.4} />
                  </span>
                </Link>
              </motion.aside>
            )}
          </motion.div>

          <a
            href="#collections"
            className="absolute -bottom-12 left-3 hidden items-center gap-2 text-[0.52rem] font-medium uppercase tracking-[0.22em] text-muted transition-colors hover:text-ink lg:flex lg:left-10"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line">
              <ArrowDown size={12} strokeWidth={1.4} />
            </span>
            Scroll to discover
          </a>
        </div>
      </div>
    </section>
  )
}
