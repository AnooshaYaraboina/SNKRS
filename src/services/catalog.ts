import type { Product } from '../types/index.ts'

/**
 * The single integration point for product data. The catalogue is loaded as a
 * separate chunk today; swap the import for `fetch('/api/products')` and the
 * Suspense and error states around it keep working.
 */
let cache: Promise<Product[]> | undefined

export function loadCatalog(): Promise<Product[]> {
  cache ??= import('../data/products.ts').then((module) => module.products)
  cache.catch(() => {
    cache = undefined
  })
  return cache
}
