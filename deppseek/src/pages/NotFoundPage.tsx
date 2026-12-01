import { ChevronRight, Home, SearchX } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { ButtonLink } from '../components/ui/Button'

export function NotFoundPage() {
  useDocumentTitle('Page not found')

  return (
    <div className="container-x flex min-h-[62vh] flex-col items-center justify-center py-20 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line text-gold-deep">
        <SearchX size={26} strokeWidth={1.1} />
      </span>
      <p className="eyebrow eyebrow-center mt-8">Error 404</p>
      <h1 className="mt-4 font-serif text-[clamp(2.8rem,7vw,5rem)] leading-none text-ink">
        Time, misplaced.
      </h1>
      <p className="mx-auto mt-5 max-w-md text-[0.9rem] leading-7 text-muted">
        The page you are looking for has slipped between the hours. Return to the
        collection and begin again.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink to="/collections">
          Explore the collection
          <ChevronRight size={14} strokeWidth={1.4} />
        </ButtonLink>
        <ButtonLink to="/" variant="outline">
          <Home size={14} strokeWidth={1.4} />
          Back home
        </ButtonLink>
      </div>
      <nav aria-label="Helpful links" className="mt-10 flex gap-6 text-[0.6rem] uppercase tracking-[0.14em] text-muted">
        <Link to="/wishlist" className="transition-colors hover:text-ink">
          Wishlist
        </Link>
        <Link to="/contact" className="transition-colors hover:text-ink">
          Contact
        </Link>
        <Link to="/care/shipping" className="transition-colors hover:text-ink">
          Shipping
        </Link>
      </nav>
    </div>
  )
}
