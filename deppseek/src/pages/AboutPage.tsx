import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { maisons, site } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { ButtonLink } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { SmartImage } from '../components/ui/SmartImage'

const milestones = [
  {
    year: '1987',
    title: 'A bench in Geneva',
    copy: 'Watchmaker Elise Marchand and collector Trần Minh open a two-room atelier with a single display case.',
  },
  {
    year: '1996',
    title: 'Saigon',
    copy: 'The first Asian boutique opens on Đồng Khởi, still the maison’s home in Vietnam.',
  },
  {
    year: '2008',
    title: 'Hanoi',
    copy: 'A second boutique opens on Tràng Tiền, with a dedicated service bench upstairs.',
  },
  {
    year: '2018',
    title: 'The five houses',
    copy: 'Chronos formalises long-standing relationships with Aurel, Nocturne, Meridian, Severin and Vantage.',
  },
]

const craftSteps = [
  {
    number: '01',
    title: 'Selected',
    copy: 'We choose one reference at a time, from a maison we know by name and have worked with for years.',
  },
  {
    number: '02',
    title: 'Inspected',
    copy: 'Thirty-six checks on our bench, from case finishing to a five-position timing test, before the watch is offered.',
  },
  {
    number: '03',
    title: 'Presented',
    copy: 'Wrapped by hand in a lacquer case, with a signed certificate, a soft cloth and a note from the watchmaker.',
  },
]

export function AboutPage() {
  useDocumentTitle('Our story')

  return (
    <div className="pb-16 sm:pb-20 lg:pb-28">
      <section className="container-x pt-10 sm:pt-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">The maison · since {site.founded}</p>
            <h1 className="mt-5 font-serif text-[clamp(2.9rem,6.4vw,5.6rem)] leading-[0.94] tracking-[-0.025em] text-ink">
              A small maison
              <br />
              with a long
              <br />
              <em className="font-light italic text-gold-deep">memory.</em>
            </h1>
            <p className="mt-7 max-w-lg text-[0.95rem] leading-7 text-muted">
              Chronos is an independent maison with two boutiques in Vietnam and a
              bench in Geneva. We do not make watches. We choose them — slowly, from
              five family-owned houses whose work we have followed for decades.
            </p>
            <p className="mt-4 max-w-lg text-[0.88rem] leading-7 text-muted/80">
              Our role is to know each reference intimately: its movement, its
              proportions, the way it will age on a wrist. That knowledge is the
              service.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ButtonLink to="/collections">
                Explore the collection
                <ArrowRight size={14} strokeWidth={1.4} />
              </ButtonLink>
              <Link to="/contact" className="link-underline">
                Visit a boutique
                <ArrowUpRight size={13} strokeWidth={1.4} />
              </Link>
            </div>
          </Reveal>

          <Reveal className="relative ml-2 sm:ml-6 lg:col-span-5 lg:col-start-8 lg:ml-6" delay={0.08}>
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 top-5 w-full border border-gold/30 sm:-bottom-5 sm:-right-5"
            />
            <div className="relative aspect-[4/5] overflow-hidden bg-stone">
              <SmartImage
                src="/images/heritage-boutique.webp"
                alt="The heritage Chronos boutique interior"
                loading="eager"
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/40 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                <p className="text-[0.52rem] font-medium uppercase tracking-[0.2em] text-cream/80">
                  Chronos Saigon
                  <br />
                  <span className="text-cream/45">12 Đồng Khởi, District 1</span>
                </p>
                <span className="font-serif text-[0.8rem] italic text-cream/50">Est. 1996</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x mt-14 sm:mt-16">
        <div className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
          {[
            { value: '1987', label: 'Founded in Geneva' },
            { value: '05', label: 'Independent maisons' },
            { value: '02', label: 'Boutiques in Vietnam' },
            { value: '36', label: 'Checks before dispatch' },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className={
                [
                  'py-6 pr-3 sm:py-7',
                  'border-l border-line py-6 pl-5 sm:py-7 sm:pl-7',
                  'border-t border-line py-6 pr-3 sm:py-7 lg:border-l lg:border-t-0 lg:pl-5',
                  'border-l border-t border-line py-6 pl-5 sm:py-7 sm:pl-7 lg:border-t-0',
                ][index]
              }
            >
              <p className="font-serif text-[clamp(2rem,3.5vw,2.8rem)] leading-none text-ink">
                {stat.value}
              </p>
              <p className="mt-2.5 text-[0.52rem] font-medium uppercase tracking-[0.18em] text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x mt-16 sm:mt-20">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="eyebrow eyebrow-center">A belief</p>
          <blockquote className="mt-6 font-serif text-[clamp(1.9rem,4.2vw,3.2rem)] leading-[1.24] tracking-[-0.01em] text-ink">
            “A watch is not an investment, though it may become one. It is a
            <em className="font-light italic text-gold-deep"> daily object of beauty</em>
            — and it should be chosen the way one chooses a chair: for how it feels
            after an hour, not how it looks in a photograph.”
          </blockquote>
          <p className="mt-6 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-muted">
            Elise Marchand · Co-founder
          </p>
        </Reveal>
      </section>

      <section id="houses" className="mt-16 scroll-mt-28 border-y border-line bg-cream/50 py-16 sm:mt-20 sm:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">The five houses</p>
              <h2 className="mt-4 font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] leading-none text-ink">
                Independent by nature.
              </h2>
            </div>
            <p className="max-w-sm text-[0.82rem] leading-6 text-muted">
              Each maison is a small, family-owned atelier with its own temperament.
              We represent them side by side because they belong together.
            </p>
          </div>

          <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {maisons.map((maison, index) => (
              <Reveal
                key={maison.name}
                delay={index * 0.05}
                className="group flex h-full flex-col bg-canvas p-6 transition-colors hover:bg-cream"
              >
                <div className="flex items-baseline justify-between">
                  <span className="text-[0.52rem] font-medium tracking-[0.18em] text-gold-deep">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[0.52rem] uppercase tracking-[0.12em] text-muted/70">
                    {maison.founded}
                  </span>
                </div>
                <h3 className="mt-9 font-serif text-[1.75rem] leading-none text-ink">
                  {maison.name}
                </h3>
                <p className="mt-2 text-[0.55rem] uppercase tracking-[0.16em] text-muted">
                  {maison.city}
                </p>
                <p className="mt-5 flex-1 text-[0.78rem] leading-6 text-muted">
                  {maison.note}
                </p>
                <Link
                  to={`/collections?brand=${encodeURIComponent(maison.name)}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-[0.55rem] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:text-gold-deep"
                >
                  View pieces
                  <ArrowRight
                    size={12}
                    strokeWidth={1.4}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="craft" className="container-x scroll-mt-28 pt-16 sm:pt-20 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="relative lg:col-span-6">
            <div className="relative aspect-[5/4] overflow-hidden bg-stone">
              <SmartImage
                src="/images/atelier-master.webp"
                alt="A watchmaker at the Chronos bench"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-3 w-[38%] border-[6px] border-canvas sm:-right-6">
              <div className="aspect-square overflow-hidden">
                <SmartImage
                  src="/images/atelier-workbench.webp"
                  alt="Tools on the atelier workbench"
                  sizes="20vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.08}>
            <p className="eyebrow">The bench</p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[0.98] text-ink">
              Three steps,
              <br />
              <em className="font-light italic text-gold-deep">no shortcuts.</em>
            </h2>
            <p className="mt-5 text-[0.88rem] leading-7 text-muted">
              The distance between a beautiful watch and a great one is usually
              invisible. It lives in a regulator, a clasp, a gasket — the parts no
              photograph celebrates.
            </p>

            <ol className="mt-7 space-y-5 border-t border-line pt-6">
              {craftSteps.map((step) => (
                <li key={step.number} className="flex gap-5">
                  <span className="w-6 shrink-0 pt-0.5 text-[0.56rem] font-medium tracking-[0.16em] text-gold-deep">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-[0.66rem] font-medium uppercase tracking-[0.16em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[0.8rem] leading-6 text-muted">{step.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="container-x pt-16 sm:pt-24">
        <div className="grid gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-3">
            <p className="eyebrow">A short history</p>
            <h2 className="mt-4 font-serif text-[2.2rem] leading-none text-ink">
              Four moments.
            </h2>
          </div>
          <div className="lg:col-span-9">
            <ol className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
              {milestones.map((milestone) => (
                <li key={milestone.year} className="border-t border-line pt-4">
                  <p className="font-serif text-[1.65rem] italic leading-none text-gold-deep">
                    {milestone.year}
                  </p>
                  <h3 className="mt-3 text-[0.64rem] font-medium uppercase tracking-[0.14em] text-ink">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-[0.78rem] leading-6 text-muted">{milestone.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="container-x pt-16 sm:pt-20">
        <div className="relative overflow-hidden bg-night px-6 py-12 text-cream sm:px-10 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_20%,rgba(166,138,91,0.2),transparent_50%)]"
          />
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow text-cream/40">An invitation</p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.02] text-cream">
                Come and see
                <em className="font-light italic text-gold-soft"> the light</em> on a
                dial.
              </h2>
              <p className="mt-4 max-w-lg text-[0.86rem] leading-7 text-cream/50">
                Photographs flatten a watch. In person it has depth, weight and a
                particular way of catching the afternoon. Book a private viewing in
                Saigon or Hanoi.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <ButtonLink to="/contact" variant="light">
                Book an appointment
                <ArrowRight size={14} strokeWidth={1.4} />
              </ButtonLink>
              <ButtonLink to="/collections" variant="text" className="text-cream">
                Browse the pieces
                <Check size={14} strokeWidth={1.4} className="text-gold" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
