import { SlidersHorizontal } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { EmptyState } from '../components/common/EmptyState.tsx'
import { Link } from '../components/common/Link.tsx'
import { Overlay, PanelHeader } from '../components/common/Overlay.tsx'
import { AppliedFilters } from '../components/products/AppliedFilters.tsx'
import { FilterPanel } from '../components/products/FilterPanel.tsx'
import { ProductCard } from '../components/products/ProductCard.tsx'
import { collections } from '../data/collections.ts'
import { useCatalog } from '../hooks/useCatalog.ts'
import { useShopFilters } from '../hooks/useShopFilters.ts'
import { useTitle } from '../hooks/useTitle.ts'
import { facetKeys, filterProducts, sortOptions, sortProducts, type Filters, type SortId } from '../utils/filters.ts'
import { cx, plural } from '../utils/format.ts'

function heading(f: Filters) {
  if (f.q) return `Results for “${f.q}”`
  const who = f.gender === 'men' ? 'Men’s' : f.gender === 'women' ? 'Women’s' : ''
  const what = f.collection ? collections.find((c) => c.id === f.collection)?.name : f.sale ? 'Sale' : f.category.length === 1 ? f.category[0] : 'Sneakers'
  return who ? `${who} ${what?.toLowerCase()}` : f.sale || f.collection || f.category.length === 1 ? what! : 'All sneakers'
}

export default function ShopPage() {
  const catalog = useCatalog()
  const shop = useShopFilters()
  const { filters, sort } = shop
  const [sheet, setSheet] = useState(false)
  const [sidebar, setSidebar] = useState(true)
  const title = heading(filters)
  useTitle(title)

  const results = useMemo(() => sortProducts(filterProducts(catalog, filters), sort), [catalog, filters, sort])
  const active = facetKeys.reduce((n, key) => n + filters[key].length, 0) + Number(filters.sale) + Number(filters.available)
  const showGuide = results.length > 7

  return (
    <div className="shell pt-8 pb-20 lg:pt-12 lg:pb-32">
      <h1 className="type-title text-[clamp(2.5rem,6vw,6rem)] break-words">{title}</h1>
      {filters.collection && <p className="mt-3 text-lg text-graphite">{collections.find((c) => c.id === filters.collection)?.blurb}</p>}

      <div className="no-scrollbar -mx-4 mt-6 flex gap-6 overflow-x-auto px-4 lg:mt-10" role="group" aria-label="Collection">
        {[{ id: '', name: 'All' }, ...collections].map((c) => {
          const on = (filters.collection ?? '') === c.id
          return (
            <button key={c.id} type="button" aria-pressed={on} onClick={() => shop.set('collection', c.id)} className={cx('relative min-h-11 shrink-0 whitespace-nowrap', on ? 'font-semibold' : 'text-graphite hover:text-ink')}>
              {c.name}
              {on && <motion.span layoutId="collection-bar" className="absolute inset-x-0 bottom-0 h-1 bg-ink" transition={{ type: 'spring', stiffness: 480, damping: 40 }} />}
            </button>
          )
        })}
      </div>

      <div className="sticky top-18 z-30 mb-6 flex min-h-14 items-center justify-between gap-4 border-y border-line bg-white">
        <button type="button" className="flex min-h-11 items-center gap-2 font-medium lg:hidden" onClick={() => setSheet(true)}>
          <SlidersHorizontal size={18} strokeWidth={1.7} aria-hidden="true" /> Filter{active > 0 && ` (${active})`}
        </button>
        <button type="button" className="hidden min-h-11 items-center gap-2 font-medium lg:flex" aria-expanded={sidebar} onClick={() => setSidebar(!sidebar)}>
          <SlidersHorizontal size={18} strokeWidth={1.7} aria-hidden="true" /> {sidebar ? 'Hide filters' : 'Show filters'}
        </button>
        <p role="status" className="nums text-graphite max-xs:hidden">
          {plural(results.length, 'pair')}
        </p>
        <label className="flex items-center gap-2">
          <span className="text-graphite max-sm:sr-only">Sort by</span>
          <select className="min-h-11 max-w-44 bg-transparent font-medium" value={sort} onChange={(e) => shop.setSort(e.target.value as SortId)}>
            {sortOptions.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={cx('grid gap-10', sidebar && 'lg:grid-cols-[15.5rem_1fr]')}>
        {sidebar && (
          <aside aria-label="Filters" className="no-scrollbar sticky top-36 hidden max-h-[calc(100dvh-10rem)] self-start overflow-y-auto pr-2 lg:block">
            <FilterPanel catalog={catalog} shop={shop} />
          </aside>
        )}
        <div>
          <h2 className="sr-only">Products</h2>
          <AppliedFilters shop={shop} />
          {results.length === 0 ? (
            <EmptyState title="No pair fits all of that" text="Try taking off a filter. Size and colour together narrow things down fastest.">
              <button type="button" className="btn btn-ink" onClick={shop.clear}>
                Clear filters
              </button>
            </EmptyState>
          ) : (
            <ul className={cx('grid grid-cols-2 gap-x-3 gap-y-10 lg:gap-x-5 lg:gap-y-14', sidebar ? 'xl:grid-cols-3' : 'lg:grid-cols-4')}>
              <AnimatePresence initial={false} mode="popLayout">
                {results.map((product, i) => (
                  <motion.li
                    key={product.slug}
                    layout="position"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                    style={{ order: i < 5 ? 0 : 2 }}
                  >
                    <ProductCard product={product} sizes="(min-width: 1280px) 26vw, 50vw" />
                  </motion.li>
                ))}
              </AnimatePresence>
              {showGuide && <GuideTile />}
            </ul>
          )}
        </div>
      </div>

      <Overlay open={sheet} onClose={() => setSheet(false)} label="Filters" side="bottom">
        <PanelHeader title="Filters" onClose={() => setSheet(false)}>
          {active > 0 && (
            <button type="button" className="link text-sm" onClick={shop.clear}>
              Clear all
            </button>
          )}
        </PanelHeader>
        <div className="px-5">
          <FilterPanel catalog={catalog} shop={shop} />
        </div>
        <div className="sticky bottom-0 border-t border-line bg-white p-4">
          <button type="button" className="btn btn-ink w-full" onClick={() => setSheet(false)}>
            Show {plural(results.length, 'pair')}
          </button>
        </div>
      </Overlay>
    </div>
  )
}

/** Sits in the grid where sizing doubt usually starts. */
function GuideTile() {
  return (
    <li className="order-1">
      <Link to="/help/sizing" className="group flex h-full min-h-64 flex-col justify-between bg-ink p-4 text-white lg:p-6">
        <span className="type-title text-[clamp(1.5rem,2.6vw,2.75rem)]">Not sure of your size?</span>
        <span>
          <span className="mb-3 block max-w-[24ch] text-sm text-ash lg:text-base">All you need is a wall, a pen and a sheet of paper.</span>
          <span className="link font-medium">Measure your feet</span>
        </span>
      </Link>
    </li>
  )
}
