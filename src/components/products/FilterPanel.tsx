import { Check, ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import type { ShopFilters } from '../../hooks/useShopFilters.ts'
import { preferences } from '../../store/preferences.ts'
import type { Product } from '../../types/index.ts'
import { facetCount, priceBands, type FacetKey } from '../../utils/filters.ts'
import { cx } from '../../utils/format.ts'
import { allSizes, convertSize, sizeSystems } from '../../utils/sizing.ts'

const swatch: Record<string, string> = {
  Black: '#17181a', White: '#ffffff', Grey: '#a3a8ad', Beige: '#d9c7a8', Brown: '#8a5a3c', Red: '#d6283a',
  Orange: '#f0803c', Yellow: '#eebc2a', Green: '#5f8a4e', Blue: '#3f7fd0', Purple: '#a58fdc', Pink: '#f08fb8',
}
const categories = ['Running', 'Lifestyle', 'Basketball', 'Training', 'Skate']

export function FilterPanel({ catalog, shop }: { catalog: Product[]; shop: ShopFilters }) {
  const { filters, toggle, set } = shop
  const system = preferences.use().system ?? (filters.gender === 'women' ? 'US W' : 'US M')
  const brands = [...new Set(catalog.map((p) => p.brand))].sort((a, b) => a.localeCompare(b))
  const colors = Object.keys(swatch).filter((c) => catalog.some((p) => p.colors.includes(c)))
  const count = (key: FacetKey, value: string) => facetCount(catalog, filters, key, value)

  const list = (key: FacetKey, options: { value: string; label: string }[]) => (
    <ul>
      {options.map(({ value, label }) => (
        <li key={value}>
          <CheckRow label={label} count={count(key, value)} checked={filters[key].includes(value)} onChange={() => toggle(key, value)} />
        </li>
      ))}
    </ul>
  )

  return (
    <div>
      <Group title="Size" open>
        <label className="mb-3 flex items-center justify-between gap-2 text-sm text-graphite">
          Shown in
          <select
            className="min-h-9 border-b border-ash bg-transparent text-ink"
            value={system}
            onChange={(e) => preferences.set((p) => ({ ...p, system: e.target.value as (typeof sizeSystems)[number] }))}
          >
            {sizeSystems.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <div className="nums grid grid-cols-5 gap-1 lg:grid-cols-4">
          {allSizes.map((size) => {
            const on = filters.size.includes(String(size))
            return (
              <button
                key={size}
                type="button"
                aria-pressed={on}
                aria-label={`${system} ${convertSize(size, system)}`}
                onClick={() => toggle('size', String(size))}
                className={cx('h-11 border text-sm transition-colors', on ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink')}
              >
                {convertSize(size, system)}
              </button>
            )
          })}
        </div>
      </Group>
      <Group title="Brand" open>{list('brand', brands.map((b) => ({ value: b, label: b })))}</Group>
      <Group title="Colour" open>
        <ul className="grid grid-cols-2">
          {colors.map((color) => {
            const on = filters.color.includes(color)
            return (
              <li key={color}>
                <button type="button" aria-pressed={on} onClick={() => toggle('color', color)} className={cx('flex min-h-11 w-full items-center gap-2.5 text-left text-sm', on && 'font-semibold')}>
                  <span className={cx('h-5 w-5 rounded-full border border-ink/20', on && 'outline-2 outline-offset-2 outline-ink')} style={{ background: swatch[color] }} />
                  {color}
                </button>
              </li>
            )
          })}
        </ul>
      </Group>
      <Group title="Price" open>{list('price', priceBands.map((b) => ({ value: b.id, label: b.label })))}</Group>
      <Group title="Made for">{list('category', categories.map((c) => ({ value: c, label: c })))}</Group>
      <Group title="Availability" open>
        <CheckRow label="In stock" checked={filters.available} onChange={() => set('available', filters.available ? '' : '1')} />
        <CheckRow label="On sale" checked={filters.sale} onChange={() => set('sale', filters.sale ? '' : '1')} />
        <p className="mt-1 text-sm text-graphite">Stock is sample data.</p>
      </Group>
    </div>
  )
}

function Group({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} className="group/filter border-b border-line pb-1">
      <summary className="type-name flex min-h-13 list-none items-center justify-between [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown size={18} strokeWidth={1.8} className="transition-transform duration-300 group-open/filter:rotate-180" aria-hidden="true" />
      </summary>
      <div className="pb-4">{children}</div>
    </details>
  )
}

function CheckRow({ label, count, checked, onChange }: { label: string; count?: number; checked: boolean; onChange: () => void }) {
  const empty = count === 0 && !checked
  return (
    <label className={cx('flex min-h-10 cursor-pointer items-center gap-3', empty && 'cursor-not-allowed text-graphite')}>
      <input type="checkbox" className="peer sr-only" checked={checked} disabled={empty} onChange={onChange} />
      <span className="grid h-5 w-5 place-items-center border border-graphite peer-checked:border-ink peer-checked:bg-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100" aria-hidden="true">
        <Check size={14} strokeWidth={3} className="text-white" />
      </span>
      <span className={cx('flex-1', checked && 'font-semibold')}>{label}</span>
      {count !== undefined && <span className="nums text-sm text-graphite">{count}</span>}
    </label>
  )
}
