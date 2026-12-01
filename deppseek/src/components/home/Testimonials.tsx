import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { testimonials } from '../../data/site'
import { cn } from '../../lib/utils'
import { Stars } from '../ui/Stars'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const active = testimonials[index]

  const goTo = (next: number) => {
    setIndex((next + testimonials.length) % testimonials.length)
  }

  return (
    <section id="reviews" className="relative scroll-mt-24 overflow-hidden border-b border-white/5 bg-night text-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_10%,rgba(166,138,91,0.12),transparent_45%)]"
      />
      <Quote
        aria-hidden="true"
        size={280}
        strokeWidth={0.3}
        className="pointer-events-none absolute -right-10 top-10 text-cream/[0.035] lg:right-10"
      />

      <div className="container-x relative py-16 sm:py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow text-cream/40">Client letters</p>
            <h2 className="mt-5 font-serif text-[clamp(2.5rem,4.5vw,3.9rem)] leading-[0.98] tracking-[-0.02em] text-cream">
              Words from
              <br />
              <em className="font-light italic text-gold-soft">the wrist.</em>
            </h2>

            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="flex items-center gap-3">
                <Stars rating={4.9} size={13} />
                <span className="font-serif text-[1.5rem] leading-none text-cream">4.9</span>
              </div>
              <p className="mt-2 text-[0.66rem] uppercase tracking-[0.14em] text-cream/35">
                From 312 verified clients
              </p>
            </div>

            <div className="mt-8 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label="Previous review"
                className="flex h-11 w-11 items-center justify-center border border-white/15 text-cream/70 transition-colors hover:border-gold hover:bg-gold hover:text-ink"
              >
                <ArrowLeft size={15} strokeWidth={1.4} />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label="Next review"
                className="flex h-11 w-11 items-center justify-center border border-white/15 text-cream/70 transition-colors hover:border-gold hover:bg-gold hover:text-ink"
              >
                <ArrowRight size={15} strokeWidth={1.4} />
              </button>
              <span className="ml-3 text-[0.62rem] tabular-nums tracking-[0.16em] text-cream/30">
                {String(index + 1).padStart(2, '0')} /{' '}
                {String(testimonials.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-8 lg:pl-10">
            <div className="hidden lg:absolute lg:inset-y-0 lg:left-0 lg:block lg:w-px lg:bg-white/10" />
            <div className="min-h-[300px] sm:min-h-[280px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.blockquote
                  key={index}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Stars rating={active.rating} size={14} className="mb-6" />
                  <p className="font-serif text-[clamp(1.55rem,3vw,2.35rem)] leading-[1.34] tracking-[-0.01em] text-cream/90">
                    “{active.quote}”
                  </p>
                  <footer className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <cite className="not-italic">
                      <span className="block text-[0.68rem] font-medium uppercase tracking-[0.16em] text-cream">
                        {active.name}
                      </span>
                      <span className="mt-1 block text-[0.62rem] text-cream/35">
                        {active.location}
                      </span>
                    </cite>
                    <span className="hidden h-px w-8 bg-gold/50 sm:block" aria-hidden="true" />
                    <span className="text-[0.64rem] italic text-cream/40">
                      {active.product}
                    </span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex gap-1.5">
              {testimonials.map((testimonial, dotIndex) => (
                <button
                  key={testimonial.name}
                  type="button"
                  onClick={() => setIndex(dotIndex)}
                  aria-label={`Read review from ${testimonial.name}`}
                  aria-current={dotIndex === index}
                  className={cn(
                    'h-[2px] transition-all duration-500',
                    dotIndex === index
                      ? 'w-8 bg-gold'
                      : 'w-4 bg-white/15 hover:bg-white/35',
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
