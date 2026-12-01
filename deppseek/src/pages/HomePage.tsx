import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { Hero } from '../components/home/Hero'
import { BrandMarquee } from '../components/home/BrandMarquee'
import { CollectionShowcase } from '../components/home/CollectionShowcase'
import { FeaturedProducts } from '../components/home/FeaturedProducts'
import { MaisonSection } from '../components/home/MaisonSection'
import { ValuesSection } from '../components/home/ValuesSection'
import { Testimonials } from '../components/home/Testimonials'
import { Newsletter } from '../components/home/Newsletter'

export function HomePage() {
  useDocumentTitle('Timeless elegance, built to last')

  return (
    <>
      <Hero />
      <BrandMarquee />
      <CollectionShowcase />
      <FeaturedProducts />
      <MaisonSection />
      <ValuesSection />
      <Testimonials />
      <Newsletter />
    </>
  )
}
