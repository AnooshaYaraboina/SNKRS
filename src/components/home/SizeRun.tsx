import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { useCatalog } from '../../hooks/useCatalog.ts'
import { preferences } from '../../store/preferences.ts'
import { sortProducts } from '../../utils/filters.ts'
import { cx, plural } from '../../utils/format.ts'
import { convertSize, sizeSystems } from '../../utils/sizing.ts'
import { Link } from '../common/Link.tsx'

const run = [5, 6, 7, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12]

/** Shoes start with a size, so the shop does too. Digits widen to fit the foot. */
export function SizeRun() {
  const catalog = useCatalog()
  const saved = preferences.use()
  const system = saved.system ?? 'US M'
  const [size, setSize] = useState(run.includes(saved.size ?? 0) ? saved.size! : 9)
  const matches = sortProducts(catalog.filter((p) => p.sizes.some((s) => s.size === size && s.stock > 0)), 'popular')

  return (
    <section aria-labelledby="size-run" className="shell py-16 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h2 id="size-run" className="type-title text-[clamp(2rem,4vw,3.75rem)]">
          Start with your size
        </h2>
        <div className="flex" role="group" aria-label="Size system">
          {sizeSystems.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={s === system}
              onClick={() => preferences.set((p) => ({ ...p, system: s }))}
              className="min-h-11 border-b-3 border-line px-3 text-sm text-graphite transition-colors aria-pressed:border-ink aria-pressed:font-semibold aria-pressed:text-ink"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="no-scrollbar -mx-4 mt-6 flex items-end overflow-x-auto px-4 lg:mt-10 lg:justify-between" role="group" aria-label="Shoe size">
        {run.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={value === size}
            onClick={() => setSize(value)}
            className={cx(
              'nums shrink-0 px-2.5 py-3 text-[clamp(2.5rem,4.6vw,5rem)] leading-none tracking-[-0.05em] transition-[font-stretch,font-weight,color] duration-400 ease-out',
              value === size ? 'text-ink [font-stretch:125%] [font-weight:900]' : 'text-graphite/70 [font-stretch:62%] [font-weight:500] hover:text-ink hover:[font-stretch:90%]',
            )}
          >
            {convertSize(value, system)}
          </button>
        ))}
      </div>

      <div className="mt-6 grid items-center gap-x-10 gap-y-6 border-t border-line pt-6 lg:grid-cols-[auto_1fr]">
        <div>
          <p role="status" className="type-name text-lg">
            {plural(matches.length, 'pair')} in {system} {convertSize(size, system)}
          </p>
          <Link to={`/shop?size=${size}`} onClick={() => preferences.set((p) => ({ ...p, size }))} className="btn btn-ink mt-4">
            Shop this size <ArrowRight size={18} className="nudge" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {matches.slice(0, 6).map((p, i) => (
            <li key={p.slug} className={cx(i > 2 && 'max-sm:hidden')}>
              <Link to={`/product/${p.slug}`} aria-label={`${p.brand} ${p.name}`} className="group block aspect-[4/3] bg-plate p-3">
                <img src={`/images/products/${p.slug}/cut-640.webp`} alt="" loading="lazy" className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-108" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
