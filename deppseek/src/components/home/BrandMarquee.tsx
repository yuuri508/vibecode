import { maisons } from '../../data/site'

export function BrandMarquee() {
  const items = [...maisons, ...maisons, ...maisons]

  return (
    <div className="overflow-hidden border-b border-line bg-cream/60 py-5">
      <div className="marquee-track flex w-max animate-marquee items-center">
        {items.map((maison, index) => (
          <div key={`${maison.name}-${index}`} className="flex items-center">
            <span className="px-7 font-serif text-[1.25rem] italic text-ink/55 sm:px-10 sm:text-[1.45rem]">
              {maison.name}
            </span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-gold/70"
            />
            <span className="mx-7 hidden text-[0.5rem] font-medium uppercase tracking-[0.2em] text-muted/60 sm:block">
              {maison.city} · {maison.founded}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
