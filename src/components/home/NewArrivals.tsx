import { useCatalog } from '../../hooks/useCatalog.ts'
import { Link } from '../common/Link.tsx'
import { Reveal } from '../common/Reveal.tsx'
import { ProductCard } from '../products/ProductCard.tsx'

const lead = 'nb2002r-plum'
const rest = ['kayano14-cream', 'gazelle-blue', 'speedcat-red', 'nb1906r-silver']

export function NewArrivals() {
  const catalog = useCatalog()
  const get = (slug: string) => catalog.find((p) => p.slug === slug)!
  return (
    <section aria-labelledby="new" className="shell pb-20 lg:pb-32">
      <div className="mb-8 flex items-end justify-between gap-6">
        <h2 id="new" className="type-title text-[clamp(2rem,4vw,3.75rem)]">
          Just unboxed
        </h2>
        <Link to="/shop?collection=new" className="link shrink-0 font-medium">
          All new arrivals
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-x-5">
        <Reveal className="col-span-2 lg:row-span-2">
          <ProductCard product={get(lead)} tone sizes="(min-width: 1024px) 50vw, 100vw" className="h-full" plateClass="aspect-square lg:aspect-auto lg:flex-1" />
        </Reveal>
        {rest.map((slug, i) => (
          <Reveal key={slug} delay={(i % 2) * 0.08}>
            <ProductCard product={get(slug)} plateClass="aspect-[4/5] lg:aspect-[5/6]" />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
