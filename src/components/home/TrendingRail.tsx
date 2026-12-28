import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { useCatalog } from '../../hooks/useCatalog.ts'
import { sortProducts } from '../../utils/filters.ts'
import { ProductCard } from '../products/ProductCard.tsx'

export function TrendingRail() {
  const trending = sortProducts(useCatalog().filter((p) => p.collections.includes('trending')), 'popular').slice(0, 9)
  const rail = useRef<HTMLUListElement>(null)
  const move = (direction: number) => rail.current?.scrollBy({ left: direction * rail.current.clientWidth * 0.7, behavior: 'smooth' })
  return (
    <section aria-labelledby="trending" className="py-20 lg:py-32">
      <div className="shell mb-8 flex items-end justify-between gap-6">
        <h2 id="trending" className="type-title text-[clamp(2rem,4vw,3.75rem)]">
          Seen on good pavements
        </h2>
        <div className="hidden gap-1 sm:flex">
          <button type="button" className="icon-btn border border-ash hover:border-ink" aria-label="Scroll back" onClick={() => move(-1)}>
            <ArrowLeft size={20} strokeWidth={1.6} />
          </button>
          <button type="button" className="icon-btn border border-ash hover:border-ink" aria-label="Scroll forward" onClick={() => move(1)}>
            <ArrowRight size={20} strokeWidth={1.6} />
          </button>
        </div>
      </div>
      <ul ref={rail} className="no-scrollbar flex snap-x scroll-px-[clamp(1rem,3vw,3rem)] gap-3 overflow-x-auto px-[clamp(1rem,3vw,3rem)] lg:gap-5">
        {trending.map((product, i) => (
          <li key={product.slug} className={i % 3 === 0 ? 'w-[82vw] shrink-0 snap-start sm:w-[34rem]' : 'w-[62vw] shrink-0 snap-start sm:w-[21.5rem]'}>
            <ProductCard product={product} tone={i % 3 === 0} plateClass="h-[26rem] sm:h-[29rem]" sizes={i % 3 === 0 ? '34rem' : '22rem'} />
          </li>
        ))}
      </ul>
    </section>
  )
}
