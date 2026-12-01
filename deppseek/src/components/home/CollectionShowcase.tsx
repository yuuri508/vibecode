import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { collections } from '../../data/collections'
import { getProductsByCollection } from '../../data/products'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SmartImage } from '../ui/SmartImage'

interface CollectionTileProps {
  slug: string
  className?: string
  horizontal?: boolean
  index: string
}

function CollectionTile({ slug, className, horizontal = false, index }: CollectionTileProps) {
  const collection = collections.find((entry) => entry.slug === slug)
  if (!collection) return null
  const count = getProductsByCollection(collection.slug).length

  return (
    <Reveal className={cn('relative', className)} y={18}>
      <Link
        to={`/collections/${collection.slug}`}
        aria-label={`Explore ${collection.name}, ${count} pieces`}
        className="group relative block h-full w-full overflow-hidden bg-stone aspect-[4/5] lg:aspect-auto"
      >
        <SmartImage
          src={collection.image}
          alt={`${collection.name} editorial`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
          wrapperClassName="absolute inset-0"
          className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/15 to-night/10 transition-opacity duration-500 group-hover:opacity-95" />

        <span
          aria-hidden="true"
          className="absolute left-5 top-5 font-serif text-[0.8rem] italic text-cream/60"
        >
          {index}
        </span>

        <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-cream/30 text-cream/80 backdrop-blur-sm transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
          <ArrowUpRight
            size={14}
            strokeWidth={1.3}
            className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>

        <span
          className={cn(
            'absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6',
            horizontal && 'lg:p-8',
          )}
        >
          <span>
            <span className="block text-[0.52rem] font-medium uppercase tracking-[0.24em] text-gold-soft">
              {collection.label} · {String(count).padStart(2, '0')} pieces
            </span>
            <span
              className={cn(
                'mt-2 block font-serif leading-none text-cream',
                horizontal
                  ? 'text-[2.1rem] sm:text-[2.6rem] lg:text-[3.2rem]'
                  : 'text-[2rem] sm:text-[2.4rem]',
              )}
            >
              {collection.shortName}
            </span>
          </span>
          <span className="mb-1 hidden max-w-[220px] text-right text-[0.68rem] leading-5 text-cream/55 sm:block">
            {collection.description.split('.')[0]}.
          </span>
        </span>
      </Link>
    </Reveal>
  )
}

export function CollectionShowcase() {
  return (
    <section id="collections" className="border-b border-line py-16 sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="The collections"
          title={
            <>
              Five ways to
              <br />
              <em className="font-light italic text-gold-deep">measure time.</em>
            </>
          }
          description="Curated by maison, complication and character — from quiet dress watches to instruments built for open water."
          action={
            <Link to="/collections" className="link-underline">
              All collections
              <ArrowUpRight size={13} strokeWidth={1.4} />
            </Link>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:auto-rows-[minmax(0,1fr)] lg:grid-cols-12 lg:grid-rows-[340px_260px_225px] lg:gap-5">
          <CollectionTile
            slug="men"
            index="01"
            className="sm:col-span-2 lg:col-span-5 lg:row-span-2"
          />
          <CollectionTile
            slug="women"
            index="02"
            className="sm:col-span-1 lg:col-span-7"
          />
          <CollectionTile
            slug="luxury"
            index="03"
            className="sm:col-span-1 lg:col-span-4"
          />
          <CollectionTile
            slug="sport"
            index="04"
            className="sm:col-span-1 lg:col-span-3"
          />
          <CollectionTile
            slug="automatic"
            index="05"
            horizontal
            className="sm:col-span-1 lg:col-span-12"
          />
        </div>
      </div>
    </section>
  )
}
