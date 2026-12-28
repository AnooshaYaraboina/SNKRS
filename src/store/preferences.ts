import type { DemoOrder } from '../services/orders.ts'
import type { Product, SizeSystem } from '../types/index.ts'
import { createStore } from './createStore.ts'
import { isStrings } from './wishlist.ts'

export interface Preferences {
  /** US men's key, matching `SizeStock.size`. */
  size: number | null
  system: SizeSystem | null
}

export const preferences = createStore<Preferences>(
  { size: null, system: null },
  { key: 'snkrs.fit.v1', valid: (v): v is Preferences => typeof v === 'object' && v !== null && 'size' in v && 'system' in v },
)

/** The shopper's own size, when this shoe has it in stock. */
export const savedSize = (product: Product) => {
  const { size } = preferences.get()
  return product.sizes.some((s) => s.size === size && s.stock > 0) ? size : null
}

export const recentSearches = createStore<string[]>([], { key: 'snkrs.searches.v1', valid: isStrings })

export function rememberSearch(term: string) {
  const clean = term.trim()
  if (clean.length < 2) return
  recentSearches.set((list) => [clean, ...list.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 5))
}

export const demoOrders = createStore<DemoOrder[]>([], {
  key: 'snkrs.demo-orders.v1',
  valid: (v): v is DemoOrder[] => Array.isArray(v) && v.every((o) => o && typeof o.reference === 'string' && Array.isArray(o.items)),
})
