import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'
import { products } from '../../data/products'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { searchCatalog } from '../../lib/catalog'
import { formatPrice } from '../../lib/utils'
import { useUIStore } from '../../store/ui'
import { SmartImage } from '../ui/SmartImage'

const popularSearches = ['Diver', 'Nocturne', 'GMT', 'Gold', 'Women', 'Automatic']

export function SearchOverlay() {
  const searchOpen = useUIStore((state) => state.searchOpen)
  const closeSearch = useUIStore((state) => state.closeSearch)
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useLockBodyScroll(searchOpen)

  const results = useMemo(
    () => searchCatalog(deferredQuery, 5),
    [deferredQuery],
  )

  const suggestions = useMemo(
    () =>
      [...products]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        )
        .slice(0, 3),
    [],
  )

  useEffect(() => {
    if (!searchOpen) return
    setQuery('')
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSearch()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [closeSearch, searchOpen])

  const submitSearch = () => {
    const trimmed = query.trim()
    if (!trimmed) return
    closeSearch()
    navigate(`/collections?q=${encodeURIComponent(trimmed)}`)
  }

  return createPortal(
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[1080] overflow-y-auto bg-canvas"
          role="dialog"
          aria-modal="true"
          aria-label="Search the collection"
        >
          <div className="min-h-full bg-[radial-gradient(ellipse_at_top,rgba(166,138,91,0.08),transparent_55%)]">
            <div className="container-x">
              <div className="flex items-center justify-between border-b border-line py-5">
                <p className="text-[0.6rem] font-medium uppercase tracking-[0.22em] text-muted">
                  Search the collection
                </p>
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:bg-ink hover:text-canvas"
                >
                  <X size={17} strokeWidth={1.4} />
                </button>
              </div>

              <div className="mx-auto max-w-4xl pb-20 pt-12 sm:pt-16">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                >
                  <p className="eyebrow eyebrow-center justify-center text-center">
                    Find your next reference
                  </p>
                  <form
                    onSubmit={(event) => {
                      event.preventDefault()
                      submitSearch()
                    }}
                    className="mt-6"
                  >
                    <div className="flex items-center gap-4 border-b border-ink/30 pb-4 focus-within:border-gold">
                      <Search
                        size={24}
                        strokeWidth={1.2}
                        className="shrink-0 text-gold-deep"
                        aria-hidden="true"
                      />
                      <label htmlFor="site-search" className="sr-only">
                        Search watches, brands or collections
                      </label>
                      <input
                        ref={inputRef}
                        id="site-search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Try “Nocturne” or “diver”"
                        autoComplete="off"
                        className="w-full bg-transparent font-serif text-[clamp(1.7rem,4vw,3.2rem)] leading-tight text-ink outline-none placeholder:text-ink/25"
                      />
                      {query && (
                        <button
                          type="button"
                          onClick={() => {
                            setQuery('')
                            inputRef.current?.focus()
                          }}
                          className="text-[0.58rem] font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                  </form>

                  <div aria-live="polite">
                    {!query.trim() && (
                      <div className="mt-10">
                        <div className="flex flex-wrap gap-2">
                          {popularSearches.map((term) => (
                            <button
                              key={term}
                              type="button"
                              onClick={() => {
                                setQuery(term)
                                inputRef.current?.focus()
                              }}
                              className="border border-line px-4 py-2 text-[0.62rem] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
                            >
                              {term}
                            </button>
                          ))}
                        </div>

                        <div className="mt-12">
                          <p className="text-[0.58rem] font-medium uppercase tracking-[0.2em] text-muted">
                            Recently added
                          </p>
                          <div className="mt-4 grid gap-x-5 gap-y-6 sm:grid-cols-3">
                            {suggestions.map((product) => (
                              <Link
                                key={product.id}
                                to={`/product/${product.slug}`}
                                onClick={closeSearch}
                                className="group flex items-center gap-3 border-t border-line pt-4 sm:block"
                              >
                                <span className="block aspect-[4/5] w-20 shrink-0 overflow-hidden bg-stone sm:w-full">
                                  <SmartImage
                                    src={product.images[0]}
                                    alt={product.name}
                                    sizes="(max-width: 640px) 80px, 30vw"
                                    className="transition-transform duration-700 group-hover:scale-[1.04]"
                                  />
                                </span>
                                <span className="sm:mt-3 sm:block">
                                  <span className="block text-[0.5rem] uppercase tracking-[0.16em] text-muted">
                                    {product.brand}
                                  </span>
                                  <span className="mt-1 block font-serif text-[1.05rem] text-ink group-hover:text-gold-deep">
                                    {product.name}
                                  </span>
                                  <span className="mt-0.5 block text-[0.62rem] text-muted">
                                    {formatPrice(product.price)}
                                  </span>
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {query.trim() && (
                      <div className="mt-9">
                        <div className="flex items-center justify-between gap-4">
                          <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-muted">
                            {results.length === 0
                              ? 'No pieces found'
                              : `${results.length} ${results.length === 1 ? 'piece' : 'pieces'} found`}
                          </p>
                          <p className="hidden text-[0.58rem] text-muted/60 sm:block">
                            Press Esc to close
                          </p>
                        </div>

                        {results.length > 0 ? (
                          <>
                            <ul className="mt-4 border-t border-line">
                              {results.map((product) => (
                                <li key={product.id}>
                                  <Link
                                    to={`/product/${product.slug}`}
                                    onClick={closeSearch}
                                    className="group flex items-center gap-4 border-b border-line py-3.5 transition-colors hover:bg-cream/60 sm:gap-5 sm:px-2"
                                  >
                                    <span className="block h-[74px] w-[58px] shrink-0 overflow-hidden bg-stone">
                                      <SmartImage
                                        src={product.images[0]}
                                        alt={product.name}
                                        sizes="58px"
                                      />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                      <span className="block text-[0.5rem] uppercase tracking-[0.16em] text-muted">
                                        {product.brand} · {product.type}
                                      </span>
                                      <span className="mt-1 block font-serif text-[1.12rem] text-ink transition-colors group-hover:text-gold-deep">
                                        {product.name}
                                      </span>
                                    </span>
                                    <span className="price-tabular hidden text-[0.72rem] text-muted sm:block">
                                      {formatPrice(product.price)}
                                    </span>
                                    <ArrowUpRight
                                      size={16}
                                      strokeWidth={1.2}
                                      className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-deep"
                                    />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            <button
                              type="button"
                              onClick={submitSearch}
                              className="mt-6 inline-flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:text-gold-deep"
                            >
                              View all results
                              <ArrowRight size={13} strokeWidth={1.4} />
                            </button>
                          </>
                        ) : (
                          <div className="mt-10 border border-line bg-cream/50 px-6 py-10 text-center">
                            <p className="font-serif text-2xl text-ink">
                              No timepieces match “{query}”
                            </p>
                            <p className="mx-auto mt-3 max-w-md text-[0.82rem] leading-6 text-muted">
                              Try a maison, a complication or a collection — or browse
                              the full catalogue.
                            </p>
                            <div className="mt-6 flex flex-wrap justify-center gap-2">
                              {popularSearches.slice(0, 4).map((term) => (
                                <button
                                  key={term}
                                  type="button"
                                  onClick={() => setQuery(term)}
                                  className="border border-line px-3.5 py-2 text-[0.58rem] uppercase tracking-[0.12em] text-ink hover:border-ink"
                                >
                                  {term}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
