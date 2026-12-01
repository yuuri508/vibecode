import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { maisons } from '../../data/site'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SmartImage } from '../ui/SmartImage'

export function MaisonSection() {
  return (
    <section className="relative overflow-hidden bg-night text-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_12%,rgba(166,138,91,0.16),transparent_46%)]"
      />
      <div className="container-x relative grid gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-28">
        <div className="relative lg:col-span-6">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/5] lg:aspect-[4/5]">
              <SmartImage
                src="/images/atelier-workbench.webp"
                alt="A watchmaker's workbench in the Chronos atelier"
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/45 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 -right-3 w-[42%] border-[6px] border-night sm:-right-6 sm:-bottom-8">
              <div className="aspect-[4/5] overflow-hidden">
                <SmartImage
                  src="/images/atelier-master.webp"
                  alt="A watchmaker regulating a movement by hand"
                  sizes="20vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <div className="mt-12 flex items-center gap-4 sm:mt-14">
            <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
            <p className="text-[0.55rem] font-medium uppercase tracking-[0.22em] text-cream/40">
              The atelier · Neuchâtel
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-4">
          <Reveal>
            <p className="eyebrow text-cream/45">The maison</p>
            <h2 className="mt-5 font-serif text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.02em] text-cream">
              Five houses.
              <br />
              <em className="font-light italic text-gold-soft">One standard.</em>
            </h2>
            <p className="mt-6 max-w-lg text-[0.92rem] leading-7 text-cream/55">
              Chronos is not a watchmaker. It is a small, independent maison that
              selects from five family-owned houses we have worked with for decades
              — Aurel, Nocturne, Meridian, Severin and Vantage. Every reference is
              inspected on our bench before it is offered.
            </p>

            <ul className="mt-9 border-t border-white/10">
              {maisons.map((maison, index) => (
                <li key={maison.name} className="border-b border-white/10">
                  <Link
                    to={`/collections?brand=${maison.name}`}
                    className="group flex items-baseline gap-4 py-3.5 transition-colors"
                  >
                    <span className="w-5 text-[0.5rem] font-medium tracking-[0.18em] text-gold/70">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-serif text-[1.35rem] text-cream transition-colors group-hover:text-gold-soft sm:text-[1.5rem]">
                      {maison.name}
                    </span>
                    <span className="ml-auto flex items-baseline gap-4">
                      <span className="text-[0.58rem] uppercase tracking-[0.14em] text-cream/30">
                        {maison.city} · {maison.founded}
                      </span>
                      <ArrowRight
                        size={13}
                        strokeWidth={1.3}
                        className="text-cream/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <ButtonLink to="/about" variant="light" size="md">
                Our story
                <ArrowRight size={14} strokeWidth={1.4} />
              </ButtonLink>
              <a
                href="mailto:appointments@chronoswatches.vn"
                className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-cream/45 underline decoration-cream/20 underline-offset-4 transition-colors hover:text-cream"
              >
                Book a private appointment
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
