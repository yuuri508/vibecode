import { ArrowLeft, ArrowRight, ChevronRight, Mail, Phone } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { getInfoPage, infoPages, site } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { cn } from '../lib/utils'
import { Reveal } from '../components/ui/Reveal'
import { NotFoundPage } from './NotFoundPage'

export function CarePage() {
  const { slug = '' } = useParams()
  const page = getInfoPage(slug)
  useDocumentTitle(page ? page.title : 'Client care')

  if (!page) return <NotFoundPage />

  const currentIndex = infoPages.findIndex((entry) => entry.slug === page.slug)
  const previous = infoPages[(currentIndex - 1 + infoPages.length) % infoPages.length]
  const next = infoPages[(currentIndex + 1) % infoPages.length]

  return (
    <div className="pb-16 sm:pb-20 lg:pb-28">
      <div className="border-b border-line bg-cream/50">
        <div className="container-x flex items-center gap-2 py-4 text-[0.58rem] uppercase tracking-[0.16em] text-muted">
          <Link to="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <ChevronRight size={11} strokeWidth={1.4} />
          <span>Client care</span>
          <ChevronRight size={11} strokeWidth={1.4} />
          <span className="text-ink">{page.title}</span>
        </div>
      </div>

      <div className="container-x grid gap-12 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-14">
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-[108px]">
            <p className="eyebrow">Client care</p>
            <h2 className="mt-4 font-serif text-[2rem] leading-tight text-ink">
              Here to help.
            </h2>
            <nav aria-label="Client care pages" className="mt-6 border-t border-line">
              {infoPages.map((entry) => {
                const active = entry.slug === page.slug
                return (
                  <Link
                    key={entry.slug}
                    to={`/care/${entry.slug}`}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between gap-3 border-b border-line py-3 text-[0.75rem] transition-colors',
                      active
                        ? 'text-ink'
                        : 'text-muted hover:text-ink',
                    )}
                  >
                    {entry.title}
                    <ChevronRight
                      size={12}
                      strokeWidth={1.4}
                      className={cn(
                        'shrink-0 transition-transform',
                        active ? 'text-gold-deep' : 'text-muted/40',
                      )}
                    />
                  </Link>
                )
              })}
            </nav>

            <div className="mt-7 border border-line bg-cream/50 p-5">
              <p className="text-[0.54rem] font-medium uppercase tracking-[0.18em] text-muted">
                Still need help?
              </p>
              <p className="mt-2 text-[0.78rem] leading-6 text-muted">
                A person reads every message. We reply within one business day.
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 flex items-center gap-2 text-[0.7rem] text-ink transition-colors hover:text-gold-deep"
              >
                <Mail size={12} strokeWidth={1.3} className="text-gold-deep" />
                {site.email}
              </a>
              <a
                href={`tel:${site.phoneHref}`}
                className="mt-1.5 flex items-center gap-2 text-[0.7rem] text-ink transition-colors hover:text-gold-deep"
              >
                <Phone size={12} strokeWidth={1.3} className="text-gold-deep" />
                {site.phone}
              </a>
            </div>
          </div>
        </aside>

        <article className="lg:col-span-8 lg:col-start-5">
          <Reveal>
            <p className="eyebrow">{page.eyebrow}</p>
            <h1 className="mt-5 font-serif text-[clamp(2.7rem,5.5vw,4.5rem)] leading-[0.96] tracking-[-0.025em] text-ink">
              {page.title}
            </h1>
            <p className="mt-6 max-w-2xl border-l border-gold/40 pl-5 text-[0.95rem] leading-7 text-muted">
              {page.intro}
            </p>
          </Reveal>

          <div className="mt-10 space-y-9 border-t border-line pt-9">
            {page.sections.map((section) => (
              <Reveal key={section.heading} y={14}>
                <h2 className="font-serif text-[1.65rem] leading-snug text-ink">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3.5">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 36)} className="text-[0.86rem] leading-7 text-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 border border-line bg-cream/50 p-5 sm:p-6">
            <p className="text-[0.55rem] font-medium uppercase tracking-[0.18em] text-gold-deep">
              A demonstration note
            </p>
            <p className="mt-2 text-[0.78rem] leading-6 text-muted">
              This is a portfolio storefront. Policies describe the intended service
              of a real boutique, but no orders are fulfilled and no payments are
              taken. Account, bag, wishlist and order data are stored locally in your
              browser.
            </p>
          </div>

          <div className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
            <Link
              to={`/care/${previous.slug}`}
              className="group flex items-start gap-3 py-2"
            >
              <ArrowLeft
                size={14}
                strokeWidth={1.4}
                className="mt-1 text-muted transition-transform group-hover:-translate-x-1"
              />
              <span>
                <span className="block text-[0.52rem] uppercase tracking-[0.16em] text-muted">
                  Previous
                </span>
                <span className="mt-1 block text-[0.8rem] text-ink transition-colors group-hover:text-gold-deep">
                  {previous.title}
                </span>
              </span>
            </Link>
            <Link
              to={`/care/${next.slug}`}
              className="group flex items-start justify-end gap-3 py-2 text-right"
            >
              <span>
                <span className="block text-[0.52rem] uppercase tracking-[0.16em] text-muted">
                  Next
                </span>
                <span className="mt-1 block text-[0.8rem] text-ink transition-colors group-hover:text-gold-deep">
                  {next.title}
                </span>
              </span>
              <ArrowRight
                size={14}
                strokeWidth={1.4}
                className="mt-1 text-muted transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}
