import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../../data/site'
import { Logo } from '../ui/Logo'

const exploreLinks = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/collections' },
  { label: "Men's watches", to: '/collections/men' },
  { label: "Women's watches", to: '/collections/women' },
  { label: 'Wishlist', to: '/wishlist' },
]

const maisonLinks = [
  { label: 'Our story', to: '/about' },
  { label: 'The five houses', to: '/about#houses' },
  { label: 'Craftsmanship', to: '/about#craft' },
  { label: 'Client reviews', to: '/#reviews' },
  { label: 'Private appointments', to: '/contact' },
]

const careLinks = [
  { label: 'Shipping & delivery', to: '/care/shipping' },
  { label: 'Returns & exchanges', to: '/care/returns' },
  { label: 'International warranty', to: '/care/warranty' },
  { label: 'Privacy policy', to: '/care/privacy' },
  { label: 'Terms of sale', to: '/care/terms' },
]

const currentYear = new Date().getFullYear()

function SocialIcon({ name }: { name: string }) {
  if (name === 'Instagram') {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (name === 'Facebook') {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d="M15 21v-7h2.5l.5-3H15V9.2c0-.9.3-1.5 1.6-1.5H18V5.1c-.4-.1-1.3-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9V11H9.5v3h2.4v7" />
      </svg>
    )
  }

  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="2.5" y="6" width="19" height="12" rx="4" />
      <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-night text-cream/55">
      <div className="container-x">
        <div className="grid gap-10 border-b border-white/10 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="sm:col-span-2 lg:col-span-3">
            <Logo tone="light" />
            <p className="mt-7 max-w-[280px] text-[0.82rem] leading-6 text-cream/45">
              A curated maison of exceptional timepieces. Five independent houses,
              one standard of mechanical excellence.
            </p>
            <div className="mt-7 flex gap-2">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Chronos on ${social.label}`}
                  className="flex h-9 w-9 items-center justify-center border border-white/15 text-cream/60 transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                >
                  <SocialIcon name={social.label} />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Explore" links={exploreLinks} />
          <FooterColumn title="The maison" links={maisonLinks} />
          <FooterColumn title="Client care" links={careLinks} />

          <div className="sm:col-span-2 lg:col-span-3">
            <p className="text-[0.58rem] font-medium uppercase tracking-[0.2em] text-cream/35">
              Visit us
            </p>
            <ul className="mt-5 space-y-4">
              {site.boutiques.map((boutique) => (
                <li key={boutique.city}>
                  <a
                    href={boutique.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex gap-2.5 text-[0.78rem] leading-5 text-cream/55 transition-colors hover:text-cream"
                  >
                    <MapPin
                      size={13}
                      strokeWidth={1.3}
                      className="mt-0.5 shrink-0 text-gold"
                    />
                    <span>
                      <span className="block text-cream/85">{boutique.name}</span>
                      {boutique.address}, {boutique.city}
                      <span className="mt-0.5 block text-[0.65rem] text-cream/35">
                        {boutique.hours}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 text-[0.73rem] text-cream/55 transition-colors hover:text-cream"
              >
                <Mail size={12} strokeWidth={1.3} className="text-gold" />
                {site.email}
              </a>
              <a
                href={`tel:${site.phoneHref}`}
                className="flex items-center gap-2 text-[0.73rem] text-cream/55 transition-colors hover:text-cream"
              >
                <Phone size={12} strokeWidth={1.3} className="text-gold" />
                {site.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden py-8 lg:py-10">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap text-center font-serif text-[clamp(1.4rem,8.3vw,8.5rem)] leading-[0.72] tracking-[0.02em] text-cream/[0.055]"
          >
            CHRONOS WATCHES
          </p>
          <div className="pointer-events-none absolute bottom-8 right-0 hidden items-end gap-2 sm:flex lg:bottom-12">
            <span className="mb-1 text-[0.52rem] uppercase tracking-[0.24em] text-gold/70">
              Est. 1987
            </span>
            <span className="font-serif text-2xl italic text-cream/30">Genève</span>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/10 py-6 text-[0.6rem] uppercase tracking-[0.12em] text-cream/30 lg:flex-row lg:items-center lg:justify-between">
          <p>© {currentYear} Chronos Watches. All rights reserved.</p>
          <p className="normal-case tracking-normal text-cream/25">
            A design concept. Orders and accounts are simulated locally.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.pexels.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-cream/70"
            >
              Photography via Pexels
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 transition-colors hover:text-cream/70"
            >
              Contact
              <ArrowUpRight size={10} strokeWidth={1.4} />
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-cream/70"
            >
              Back to top
              <ArrowUp size={11} strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: { label: string; to: string }[]
}) {
  return (
    <div className="lg:col-span-2">
      <p className="text-[0.58rem] font-medium uppercase tracking-[0.2em] text-cream/35">
        {title}
      </p>
      <ul className="mt-5 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.to}
              className="inline-flex text-[0.78rem] leading-5 text-cream/55 transition-colors hover:text-cream"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
