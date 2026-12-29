import { ArrowRight } from 'lucide-react'
import { Link } from '../components/common/Link.tsx'
import { Reveal } from '../components/common/Reveal.tsx'
import { collections } from '../data/collections.ts'
import { useCatalog } from '../hooks/useCatalog.ts'
import { useTitle } from '../hooks/useTitle.ts'
import { cx, plural } from '../utils/format.ts'

export default function CollectionsPage() {
  useTitle('Collections')
  const catalog = useCatalog()
  return (
    <div className="pt-8 lg:pt-12">
      <h1 className="type-title shell pb-8 text-[clamp(2.5rem,6vw,6rem)] lg:pb-14">Collections</h1>
      {collections.map((collection, i) => {
        const hero = catalog.find((p) => p.slug === collection.heroSlug)!
        const count = catalog.filter((p) => p.collections.includes(collection.id)).length
        return (
          <Link key={collection.id} to={`/shop?collection=${collection.id}`} className="stage group block overflow-hidden -outline-offset-4" style={{ '--tone': hero.tone } as React.CSSProperties}>
            <Reveal className={cx('shell flex min-h-[26rem] flex-col gap-4 py-8 lg:min-h-[32rem] lg:items-center lg:py-6', i % 2 ? 'lg:flex-row-reverse' : 'lg:flex-row')}>
              <div className="lg:w-[42%]">
                <h2 className="type-campaign text-[clamp(2.4rem,5.4vw,5.5rem)] leading-[0.86]!">{collection.name}</h2>
                <p className="mt-5 text-lg font-medium">{collection.blurb}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-medium">
                  <span className="link">Shop {plural(count, 'pair')}</span>
                  <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
              <img src={hero.images[0].src} srcSet={hero.images[0].srcSet} sizes="(min-width: 1024px) 50vw, 100vw" alt={hero.images[0].alt} loading={i > 1 ? 'lazy' : 'eager'} className="mx-auto w-[88%] max-w-4xl -rotate-6 object-contain transition-transform duration-700 ease-out group-hover:rotate-0 lg:max-h-[30rem] lg:w-[54%]" />
            </Reveal>
          </Link>
        )
      })}
    </div>
  )
}
