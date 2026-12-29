import { ArrowUpRight } from 'lucide-react'
import { collections } from '../../data/collections.ts'
import { useCatalog } from '../../hooks/useCatalog.ts'
import { Link } from '../common/Link.tsx'

/** Five doors, each in the colour of the shoe behind it. The one you reach for opens. */
export function CollectionPanels() {
  const catalog = useCatalog()
  return (
    <section aria-label="Collections">
      <ul className="flex flex-col lg:h-[min(80vh,44rem)] lg:flex-row">
        {collections.map((collection) => {
          const hero = catalog.find((p) => p.slug === collection.heroSlug)!
          return (
            <li key={collection.id} className="group/panel relative overflow-hidden lg:min-w-0 lg:flex-1 lg:transition-[flex-grow] lg:duration-600 lg:ease-out lg:first:grow-[2.4] lg:focus-within:grow-[2.4] lg:hover:grow-[2.4] lg:[ul:has(li:not(:first-child):is(:hover,:focus-within))>&:first-child:not(:hover)]:grow">
              <Link to={`/shop?collection=${collection.id}`} className="stage relative flex h-44 flex-col justify-between p-4 -outline-offset-4 sm:h-52 lg:h-full lg:p-6" style={{ '--tone': hero.tone } as React.CSSProperties}>
                <span className="relative z-10 flex items-start justify-between gap-3">
                  <span className="type-title max-w-[9ch] text-3xl lg:text-[clamp(1.2rem,1.75vw,2.1rem)]">{collection.name}</span>
                  <ArrowUpRight size={26} strokeWidth={1.6} className="shrink-0 transition-transform duration-300 group-hover/panel:translate-x-1 group-hover/panel:-translate-y-1" aria-hidden="true" />
                </span>
                <img
                  src={`/images/products/${hero.slug}/cut-1400.webp`}
                  srcSet={hero.images[0].srcSet}
                  sizes="(min-width: 1024px) 38vw, 60vw"
                  alt=""
                  loading="lazy"
                  className="absolute top-1/2 right-[-4%] w-[58%] -translate-y-1/2 -rotate-12 transition-transform duration-700 ease-out lg:right-auto lg:left-1/2 lg:w-[min(30rem,34vw)] lg:-translate-x-1/2 lg:group-hover/panel:-rotate-6"
                />
                <span className="relative z-10 max-w-[13rem] text-sm font-medium max-lg:w-1/2 sm:text-base">{collection.blurb}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
