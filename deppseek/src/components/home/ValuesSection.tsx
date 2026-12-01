import { CalendarClock, ShieldCheck, Truck, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

interface Value {
  icon: LucideIcon
  title: string
  copy: string
}

const values: Value[] = [
  {
    icon: ShieldCheck,
    title: 'Provenance assured',
    copy: 'Sourced directly from each maison, then inspected and timed by our own watchmakers before sale.',
  },
  {
    icon: Wrench,
    title: 'Five-year warranty',
    copy: 'Every timepiece carries a five-year international mechanical warranty and lifetime aftercare.',
  },
  {
    icon: Truck,
    title: 'Insured delivery',
    copy: 'Complimentary, fully insured delivery across Vietnam, presented in our double-boxed lacquer case.',
  },
  {
    icon: CalendarClock,
    title: 'Private appointments',
    copy: 'One-to-one viewings in Saigon and Hanoi, with tea, time and no obligation to decide.',
  },
]

export function ValuesSection() {
  return (
    <section className="border-b border-line bg-canvas py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why Chronos"
          title={
            <>
              Considered in
              <em className="font-light italic text-gold-deep"> every detail.</em>
            </>
          }
          description="From the first conversation to the service decades later, the experience is designed to be as enduring as the watch."
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-10">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <Reveal key={value.title} delay={index * 0.07} className="group">
                <div className="flex items-baseline justify-between border-t border-line pt-5">
                  <span className="text-[0.55rem] font-medium tracking-[0.2em] text-gold-deep">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Icon
                    size={20}
                    strokeWidth={1.1}
                    className="text-muted/60 transition-colors duration-300 group-hover:text-gold-deep"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-6 font-serif text-[1.5rem] leading-snug text-ink">
                  {value.title}
                </h3>
                <p className="mt-3 text-[0.82rem] leading-6 text-muted">{value.copy}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
