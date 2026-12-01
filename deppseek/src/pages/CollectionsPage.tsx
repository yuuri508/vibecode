import { useDeferredValue, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ChevronDown,
  ChevronRight,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { collections } from '../data/collections'
import { products } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useProducts } from '../hooks/useProducts'
import {
  filterAndSortProducts,
  type CatalogFilters,
} from '../lib/catalog'
import { cn } from '../lib/utils'
import type { PriceBand, SortOption } from '../types'
import { ProductGrid } from '../components/product/ProductGrid'
import { ProductGridSkeleton } from '../components/product/ProductCardSkeleton'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'

const brands = [...new Set(products.map((product) => product.brand))]
const types = [...new Set(products.map((product) => product.type))]

const priceBands: { value: PriceBand; label: string }[] = [
  { value: 'all', label: 'All prices' },
  { value: 'under-100', label: 'Under ₫100 million' },
  { value: '100-200', label: '₫100 – 200 million' },
  { value: 'over-200', label: 'Over ₫200 million' },
]

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest first' },
  { value: 'price-asc', label: 'Price · low to high' },
  { value: 'price-desc', label: 'Price · high to low' },
  { value: 'rating', label: 'Highest rated' },
]

export function CollectionsPage() {
  useDocumentTitle('The collection')
  const { isLoading } = useProducts(360)
  const [searchParams, setSearchParams] = useSearchParams()
  const [priceBand, setPriceBand] = useState<PriceBand>('all')
  const [type, setType] = useState('all')
  const [sort, setSort] = useState<SortOption>('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const query = searchParams.get('q') ?? ''
  const activeBrands = (searchParams.get('brand') ?? '')
    .split(',')
    .filter(Boolean)
  const deferredQuery = useDeferredValue(query)

  const filters: CatalogFilters = {
    query: deferredQuery,
    brands: activeBrands,
    priceBand,
    type,
    sort,
  }

  const results = filterAndSortProducts(products, filters)
  const activeFilterCount =
    (query ? 1 : 0) +
    activeBrands.length +
    (priceBand !== 'all' ? 1 : 0) +
    (type !== 'all' ? 1 : 0)

  const updateQuery = (value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set('q', value)
    else next.delete('q')
    setSearchParams(next, { replace: true })
  }

  const toggleBrand = (brand: string) => {
    const nextBrands = activeBrands.includes(brand)
      ? activeBrands.filter((entry) => entry !== brand)
      : [...activeBrands, brand]
    const next = new URLSearchParams(searchParams)
    if (nextBrands.length > 0) next.set('brand', nextBrands.join(','))
    else next.delete('brand')
    setSearchParams(next, { replace: true })
  }

  const resetFilters = () => {
    setSearchParams({}, { replace: true })
    setPriceBand('all')
    setType('all')
    setSort('featured')
  }

  return (
    <div className="pb-16 sm:pb-20 lg:pb-28">
      <div className="border-b border-line bg-cream/50">
        <div className="container-x flex items-center gap-2 py-4 text-[0.58rem] uppercase tracking-[0.16em] text-muted">
          <Link to="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <ChevronRight size={11} strokeWidth={1.4} />
          <span className="text-ink">Collections</span>
        </div>
      </div>

      <div className="container-x pt-10 sm:pt-14">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">The collection · {products.length} references</p>
            <h1 className="mt-5 font-serif text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.95] tracking-[-0.025em] text-ink">
              A considered
              <br />
              <em className="font-light italic text-gold-deep">catalogue.</em>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.9rem] leading-7 text-muted">
              Ten references from five independent maisons. Filter by maison, price
              or character — or search for a dial you remember.
            </p>
          </div>
        </Reveal>

        <div className="mt-9 flex items-center gap-2 overflow-x-auto border-y border-line py-3.5 no-scrollbar">
          <span className="shrink-0 text-[0.55rem] font-medium uppercase tracking-[0.2em] text-muted">
            Collections
          </span>
          <span className="mx-1 h-3 w-px shrink-0 bg-line" aria-hidden="true" />
          {collections.map((collection) => (
            <Link
              key={collection.slug}
              to={`/collections/${collection.slug}`}
              className="shrink-0 border border-line px-3.5 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
            >
              {collection.shortName}
            </Link>
          ))}
        </div>
      </div>

      <div className="container-x mt-8 lg:mt-10">
        <div className="lg:grid lg:grid-cols-[248px_1fr] lg:items-start lg:gap-10 xl:gap-14">
          <aside
            className={cn(
              'border border-line bg-cream/40 p-5 lg:sticky lg:top-[104px] lg:block lg:border-0 lg:bg-transparent lg:p-0',
              filtersOpen ? 'block' : 'hidden lg:block',
            )}
            aria-label="Catalogue filters"
          >
            <div className="flex items-center justify-between">
              <p className="text-[0.62rem] font-medium uppercase tracking-[0.2em] text-ink">
                Filters
              </p>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[0.55rem] font-medium uppercase tracking-[0.12em] text-muted underline underline-offset-2 transition-colors hover:text-ink"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="mt-5">
              <label htmlFor="catalog-search" className="sr-only">
                Search watches
              </label>
              <div className="flex items-center gap-2 border-b border-line pb-2 focus-within:border-gold">
                <Search size={14} strokeWidth={1.4} className="shrink-0 text-muted" />
                <input
                  id="catalog-search"
                  type="search"
                  value={query}
                  onChange={(event) => updateQuery(event.target.value)}
                  placeholder="Search the catalogue"
                  className="w-full bg-transparent py-1 text-[0.78rem] text-ink outline-none placeholder:text-muted/60"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => updateQuery('')}
                    aria-label="Clear search"
                    className="text-muted transition-colors hover:text-ink"
                  >
                    <X size={13} strokeWidth={1.4} />
                  </button>
                )}
              </div>
            </div>

            <fieldset className="mt-7 border-t border-line pt-5">
              <legend className="text-[0.55rem] font-medium uppercase tracking-[0.2em] text-muted">
                Maison
              </legend>
              <div className="mt-3.5 space-y-2.5">
                {brands.map((brand) => (
                  <label
                    key={brand}
                    className="flex cursor-pointer items-center gap-2.5 text-[0.78rem] text-ink/80 transition-colors hover:text-ink"
                  >
                    <input
                      type="checkbox"
                      checked={activeBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="h-3.5 w-3.5 accent-[#a68a5b]"
                    />
                    {brand}
                    <span className="ml-auto text-[0.6rem] tabular-nums text-muted/60">
                      {products.filter((product) => product.brand === brand).length}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-7 border-t border-line pt-5">
              <legend className="text-[0.55rem] font-medium uppercase tracking-[0.2em] text-muted">
                Price
              </legend>
              <div className="mt-3.5 space-y-2.5">
                {priceBands.map((band) => (
                  <label
                    key={band.value}
                    className="flex cursor-pointer items-center gap-2.5 text-[0.78rem] text-ink/80 transition-colors hover:text-ink"
                  >
                    <input
                      type="radio"
                      name="price-band"
                      value={band.value}
                      checked={priceBand === band.value}
                      onChange={() => setPriceBand(band.value)}
                      className="h-3.5 w-3.5 accent-[#a68a5b]"
                    />
                    {band.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-7 border-t border-line pt-5">
              <legend className="text-[0.55rem] font-medium uppercase tracking-[0.2em] text-muted">
                Character
              </legend>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setType('all')}
                  className={cn(
                    'border px-3 py-1.5 text-[0.56rem] font-medium uppercase tracking-[0.1em] transition-colors',
                    type === 'all'
                      ? 'border-ink bg-ink text-canvas'
                      : 'border-line text-ink/75 hover:border-ink',
                  )}
                >
                  All
                </button>
                {types.map((entry) => (
                  <button
                    key={entry}
                    type="button"
                    onClick={() => setType(entry)}
                    className={cn(
                      'border px-3 py-1.5 text-[0.56rem] font-medium uppercase tracking-[0.1em] transition-colors',
                      type === entry
                        ? 'border-ink bg-ink text-canvas'
                        : 'border-line text-ink/75 hover:border-ink',
                    )}
                  >
                    {entry}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-8 border-t border-line pt-5">
              <p className="text-[0.66rem] leading-5 text-muted">
                Need help choosing? Our watchmakers are available for a private
                consultation.
              </p>
              <Link
                to="/contact"
                className="mt-3 inline-flex text-[0.58rem] font-medium uppercase tracking-[0.14em] text-gold-deep underline decoration-gold/40 underline-offset-4 transition-colors hover:text-ink"
              >
                Speak with us
              </Link>
            </div>
          </aside>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setFiltersOpen((open) => !open)}
                  className="inline-flex items-center gap-2 border border-line px-3 py-2 text-[0.58rem] font-medium uppercase tracking-[0.12em] text-ink lg:hidden"
                  aria-expanded={filtersOpen}
                >
                  <SlidersHorizontal size={13} strokeWidth={1.4} />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[0.5rem] text-ink">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                <p
                  className="text-[0.6rem] uppercase tracking-[0.14em] text-muted"
                  aria-live="polite"
                >
                  {isLoading
                    ? 'Loading references'
                    : `${results.length} ${results.length === 1 ? 'reference' : 'references'}`}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="sort"
                  className="text-[0.55rem] font-medium uppercase tracking-[0.14em] text-muted"
                >
                  Sort
                </label>
                <div className="relative">
                  <select
                    id="sort"
                    value={sort}
                    onChange={(event) => setSort(event.target.value as SortOption)}
                    className="appearance-none border border-line bg-transparent py-2 pl-3 pr-8 text-[0.62rem] font-medium uppercase tracking-[0.1em] text-ink outline-none transition-colors hover:border-ink focus:border-gold"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={12}
                    strokeWidth={1.4}
                    className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted"
                  />
                </div>
              </div>
            </div>

            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-4">
                {query && (
                  <ActiveChip label={`“${query}”`} onClear={() => updateQuery('')} />
                )}
                {activeBrands.map((brand) => (
                  <ActiveChip
                    key={brand}
                    label={brand}
                    onClear={() => toggleBrand(brand)}
                  />
                ))}
                {priceBand !== 'all' && (
                  <ActiveChip
                    label={
                      priceBands.find((band) => band.value === priceBand)?.label ?? ''
                    }
                    onClear={() => setPriceBand('all')}
                  />
                )}
                {type !== 'all' && (
                  <ActiveChip label={type} onClear={() => setType('all')} />
                )}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-1 text-[0.55rem] uppercase tracking-[0.12em] text-muted underline underline-offset-2 hover:text-ink"
                >
                  Clear all
                </button>
              </div>
            )}

            <div className="mt-7">
              {isLoading ? (
                <ProductGridSkeleton count={6} />
              ) : results.length > 0 ? (
                <ProductGrid products={results} columns={3} />
              ) : (
                <div className="flex flex-col items-center border border-line bg-cream/40 px-6 py-16 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-line text-gold-deep">
                    <Search size={22} strokeWidth={1.2} />
                  </span>
                  <h2 className="mt-5 font-serif text-[2rem] text-ink">
                    No references found
                  </h2>
                  <p className="mt-3 max-w-sm text-[0.85rem] leading-6 text-muted">
                    Nothing matches this combination. Try a different maison or clear
                    your filters to see the full collection.
                  </p>
                  <Button type="button" variant="outline" className="mt-6" onClick={resetFilters}>
                    Clear filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ActiveChip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 border border-line bg-cream px-2.5 py-1 text-[0.58rem] text-ink">
      {label}
      <button
        type="button"
        onClick={onClear}
        aria-label={`Remove filter ${label}`}
        className="text-muted transition-colors hover:text-danger"
      >
        <X size={11} strokeWidth={1.6} />
      </button>
    </span>
  )
}
