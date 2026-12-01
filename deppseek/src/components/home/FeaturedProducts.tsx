import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../../data/products'
import { useProducts } from '../../hooks/useProducts'
import { ProductGrid } from '../product/ProductGrid'
import { ProductGridSkeleton } from '../product/ProductCardSkeleton'
import { SectionHeading } from '../ui/SectionHeading'

const editIds = [
  'chr-01',
  'chr-03',
  'chr-05',
  'chr-06',
  'chr-02',
  'chr-07',
  'chr-09',
  'chr-10',
]

export function FeaturedProducts() {
  const { isLoading } = useProducts(420)
  const edit = editIds.flatMap((id) => {
    const product = products.find((entry) => entry.id === id)
    return product ? [product] : []
  })

  return (
    <section id="edit" className="border-b border-line bg-cream/40 py-16 sm:py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="The Chronos edit"
          title={
            <>
              Objects of
              <br />
              <em className="font-light italic text-gold-deep">quiet desire.</em>
            </>
          }
          description="Eight references chosen by our watchmakers for the integrity of their movements and the quality of their finishing."
          action={
            <Link to="/collections" className="link-underline">
              View all 10 references
              <ArrowUpRight size={13} strokeWidth={1.4} />
            </Link>
          }
        />

        <div className="mt-10 sm:mt-14">
          {isLoading ? (
            <ProductGridSkeleton count={8} />
          ) : (
            <ProductGrid products={edit} />
          )}
        </div>
      </div>
    </section>
  )
}
