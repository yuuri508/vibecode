import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { collections, getCollection } from '../data/collections'
import { getProductsByCollection } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useProducts } from '../hooks/useProducts'
import { cn } from '../lib/utils'
import { ProductGrid } from '../components/product/ProductGrid'
import { ProductGridSkeleton } from '../components/product/ProductCardSkeleton'
import { ButtonLink } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { SmartImage } from '../components/ui/SmartImage'
import { NotFoundPage } from './NotFoundPage'

const currentYear = new Date().getFullYear()

export function CollectionDetailPage() {
  const { slug = '' } = useParams()
  const collection = getCollection(slug)
  const { isLoading } = useProducts(320)
  useDocumentTitle(collection ? collection.name : 'Collection not found')

  if (!collection) return <NotFoundPage />

  const pieces = getProductsByCollection(collection.slug)
  const otherCollections = collections.filter((entry) => entry.slug !== collection.slug)

  return (
    <div className="pb-16 sm:pb-20 lg:pb-28">
      <div className="border-b border-line bg-cream/50">
        <div className="container-x flex items-center gap-2 py-4 text-[0.58rem] uppercase tracking-[0.16em] text-muted">
          <Link to="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <ChevronRight size={11} strokeWidth={1.4} />
          <Link to="/collections" className="transition-colors hover:text-ink">
            Collections
          </Link>
          <ChevronRight size={11} strokeWidth={1.4} />
          <span className="text-ink">{collection.shortName}</span>
        </div>
      </div>

      <section className="container-x pt-10 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <Reveal className="lg:col-span-6 xl:col-span-5">
            <p className="eyebrow">
              {collection.label} · {String(pieces.length).padStart(2, '0')} pieces
            </p>
            <h1 className="mt-5 font-serif text-[clamp(3rem,6.5vw,5.8rem)] leading-[0.92] tracking-[-0.025em] text-ink">
              {collection.name.split(' ')[0]}
              <br />
              <em className="font-light italic text-gold-deep">
                {collection.name.split(' ').slice(1).join(' ').toLowerCase()}
              </em>
            </h1>
            <p className="mt-6 max-w-lg text-[0.95rem] leading-7 text-muted">
              {collection.description}
            </p>
            <p className="mt-4 max-w-lg text-[0.85rem] leading-7 text-muted/80">
              {collection.editorial}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#pieces"
                className="inline-flex h-12 items-center gap-2.5 border border-ink bg-ink px-7 text-[0.66rem] font-medium uppercase tracking-[0.16em] text-canvas transition-colors hover:border-gold-deep hover:bg-gold-deep hover:text-cream"
              >
                Shop the edit
                <ArrowRight size={14} strokeWidth={1.4} />
              </a>
              <Link to="/contact" className="link-underline">
                Private viewing
                <ArrowUpRight size={13} strokeWidth={1.4} />
              </Link>
            </div>
          </Reveal>

          <Reveal className="relative ml-2 sm:ml-6 lg:col-span-6 lg:col-start-7 lg:ml-8" y={24}>
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 top-5 w-full border border-gold/30 sm:-bottom-5 sm:-right-5"
            />
            <div className="relative aspect-[4/5] overflow-hidden bg-stone">
              <SmartImage
                src={collection.image}
                alt={`${collection.name} editorial`}
                loading="eager"
                sizes="(max-width: 1024px) 90vw, 48vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/35 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 text-[0.55rem] font-medium uppercase tracking-[0.2em] text-cream/80">
                The {collection.shortName.toLowerCase()} edit · {currentYear}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="pieces" className="container-x scroll-mt-28 pt-16 sm:pt-20 lg:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-line pb-5">
          <div>
            <p className="text-[0.56rem] font-medium uppercase tracking-[0.2em] text-muted">
              The selection
            </p>
            <h2 className="mt-2 font-serif text-[2.2rem] leading-none text-ink sm:text-[2.6rem]">
              Pieces in this edit
            </h2>
          </div>
          <p className="text-[0.68rem] uppercase tracking-[0.12em] text-muted">
            {pieces.length} {pieces.length === 1 ? 'reference' : 'references'}
          </p>
        </div>

        <div className="mt-10">
          {isLoading ? (
            <ProductGridSkeleton count={pieces.length} />
          ) : (
            <ProductGrid products={pieces} columns={3} priorityCount={3} />
          )}
        </div>
      </section>

      <section className="container-x pt-16 sm:pt-20 lg:pt-24">
        <div className="border-t border-line pt-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-[0.56rem] font-medium uppercase tracking-[0.2em] text-muted">
              Continue exploring
            </p>
            <Link to="/collections" className="link-underline">
              Full catalogue
              <ArrowUpRight size={13} strokeWidth={1.4} />
            </Link>
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {otherCollections.map((entry) => (
              <Link
                key={entry.slug}
                to={`/collections/${entry.slug}`}
                className="group flex items-center justify-between gap-4 border border-line bg-cream/40 px-5 py-4 transition-colors hover:border-ink/25 hover:bg-cream"
              >
                <span>
                  <span className="block text-[0.48rem] font-medium uppercase tracking-[0.18em] text-gold-deep">
                    {entry.label}
                  </span>
                  <span className="mt-1 block font-serif text-[1.3rem] text-ink transition-colors group-hover:text-gold-deep">
                    {entry.shortName}
                  </span>
                </span>
                <span
                  className={cn(
                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-all',
                    'group-hover:border-gold group-hover:bg-gold group-hover:text-ink',
                  )}
                >
                  <ArrowUpRight size={12} strokeWidth={1.4} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="container-x mt-16 sm:mt-20">
        <div className="flex flex-col items-start justify-between gap-5 border border-line bg-cream/50 px-6 py-8 sm:flex-row sm:items-center sm:px-9">
          <div>
            <p className="eyebrow">The private viewing</p>
            <p className="mt-3 font-serif text-[1.8rem] leading-snug text-ink sm:text-[2.1rem]">
              See the {collection.shortName.toLowerCase()} collection in person.
            </p>
          </div>
          <ButtonLink to="/contact" variant="outline">
            Book an appointment
            <ArrowRight size={14} strokeWidth={1.4} />
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}
