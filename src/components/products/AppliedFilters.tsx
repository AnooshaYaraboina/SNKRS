import { X } from 'lucide-react'
import type { ShopFilters } from '../../hooks/useShopFilters.ts'
import { preferences } from '../../store/preferences.ts'
import { facetKeys, priceBands } from '../../utils/filters.ts'
import { formatSize } from '../../utils/sizing.ts'

/** Always above the list, so shoppers can see and undo what narrowed it. */
export function AppliedFilters({ shop }: { shop: ShopFilters }) {
  const { filters, toggle, set, clear } = shop
  const system = preferences.use().system ?? (filters.gender === 'women' ? 'US W' : 'US M')
  const chips = [
    ...(filters.q ? [{ id: 'q', label: `“${filters.q}”`, remove: () => set('q', '') }] : []),
    ...facetKeys.flatMap((key) =>
      filters[key].map((value) => ({
        id: `${key}-${value}`,
        label: key === 'size' ? formatSize(Number(value), system) : key === 'price' ? (priceBands.find((b) => b.id === value)?.label ?? value) : value,
        remove: () => toggle(key, value),
      })),
    ),
    ...(filters.sale ? [{ id: 'sale', label: 'On sale', remove: () => set('sale', '') }] : []),
    ...(filters.available ? [{ id: 'available', label: 'In stock', remove: () => set('available', '') }] : []),
  ]
  if (!chips.length) return null
  return (
    <ul className="flex flex-wrap items-center gap-2 pb-5" aria-label="Applied filters">
      {chips.map((chip) => (
        <li key={chip.id}>
          <button type="button" onClick={chip.remove} aria-label={`Remove filter ${chip.label}`} className="flex min-h-9 items-center gap-2 bg-plate px-3 text-sm transition-colors hover:bg-ink hover:text-white">
            {chip.label} <X size={14} aria-hidden="true" />
          </button>
        </li>
      ))}
      <li>
        <button type="button" onClick={clear} className="link ml-2 text-sm">
          Clear all
        </button>
      </li>
    </ul>
  )
}
