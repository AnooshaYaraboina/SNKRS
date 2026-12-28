import { useParams } from 'react-router'
import { Link } from '../components/common/Link.tsx'
import { BuyBox } from '../components/products/BuyBox.tsx'
import { Gallery } from '../components/products/Gallery.tsx'
import { ProductCard } from '../components/products/ProductCard.tsx'
import { Reviews } from '../components/products/Reviews.tsx'
import { useCatalog } from '../hooks/useCatalog.ts'
import { useTitle } from '../hooks/useTitle.ts'
import type { Product } from '../types/index.ts'
import NotFoundPage from './NotFoundPage.tsx'

function related(catalog: Product[], product: Product) {
  const score = (p: Product) =>
    Number(p.category === product.category) * 2 + Number(p.brand === product.brand) + p.collections.filter((c) => product.collections.includes(c)).length - Math.abs(p.price - product.price) / 50
  return catalog
    .filter((p) => p.style !== product.style && (product.gender === 'unisex' || p.gender === 'unisex' || p.gender === product.gender))
    .sort((a, b) => score(b) - score(a))
    .slice(0, 4)
}

export default function ProductPage() {
  const { slug } = useParams()
  const catalog = useCatalog()
  const product = catalog.find((p) => p.slug === slug)
  if (!product) return <NotFoundPage />
  return <Detail key={product.slug} product={product} catalog={catalog} />
}

function Detail({ product, catalog }: { product: Product; catalog: Product[] }) {
  useTitle(`${product.brand} ${product.name}`)
  return (
    <>
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_clamp(23rem,31vw,33rem)]">
        <Gallery product={product} />
        <div className="px-4 pt-8 pb-12 lg:px-[clamp(1.75rem,3vw,3rem)] lg:pt-10">
          <div className="lg:sticky lg:top-24">
            <BuyBox product={product} />
          </div>
        </div>
      </div>

      <section aria-label="Details" className="shell grid gap-10 py-14 lg:grid-cols-2 lg:gap-20 lg:py-24">
        <p className="type-title max-w-[24ch] text-[clamp(1.6rem,2.7vw,2.6rem)] leading-[1.12]!">{product.description}</p>
        <div>
          <dl className="border-t-3 border-ink">
            {product.specs.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-3.5">
                <dt className="text-graphite">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <Link to="/help/care" className="link mt-5 inline-block text-sm">
            How to look after them
          </Link>
        </div>
      </section>

      <Reviews product={product} />

      <section aria-labelledby="related" className="shell pb-20 lg:pb-32">
        <h2 id="related" className="type-title mb-8 text-[clamp(2rem,3.4vw,3.25rem)]">
          Goes near these
        </h2>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-x-5">
          {related(catalog, product).map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
