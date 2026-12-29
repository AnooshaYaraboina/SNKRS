import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { facetKeys, parseFilters, sortOptions, type FacetKey, type SortId } from '../utils/filters.ts'

/** Filter state lives in the URL, so every view can be shared and the back button works. */
export function useShopFilters() {
  const [params, setParams] = useSearchParams()
  const filters = useMemo(() => parseFilters(params), [params])
  const sort = sortOptions.find((o) => o.id === params.get('sort'))?.id ?? 'featured'

  const update = (change: (next: URLSearchParams) => void) => {
    const next = new URLSearchParams(params)
    change(next)
    setParams(next, { preventScrollReset: true })
  }
  const setOrDelete = (next: URLSearchParams, key: string, value: string) => (value ? next.set(key, value) : next.delete(key))

  return {
    filters,
    sort,
    setSort: (id: SortId) => update((n) => setOrDelete(n, 'sort', id === 'featured' ? '' : id)),
    set: (key: string, value: string) => update((n) => setOrDelete(n, key, value)),
    toggle: (key: FacetKey, value: string) =>
      update((n) => {
        const list = filters[key]
        setOrDelete(n, key, (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]).join(','))
      }),
    clear: () => update((n) => [...facetKeys, 'sale', 'available', 'q', 'collection'].forEach((key) => n.delete(key))),
  }
}

export type ShopFilters = ReturnType<typeof useShopFilters>
