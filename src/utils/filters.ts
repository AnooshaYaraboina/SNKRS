import type { CollectionId, Gender, Product } from '../types/index.ts'

export type SortId = 'featured' | 'newest' | 'popular' | 'price-asc' | 'price-desc'

export const sortOptions: { id: SortId; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest' },
  { id: 'popular', label: 'Best selling' },
  { id: 'price-asc', label: 'Price, low to high' },
  { id: 'price-desc', label: 'Price, high to low' },
]

export const priceBands = [
  { id: '0-99', label: 'Under $100', min: 0, max: 99 },
  { id: '100-129', label: '$100 to $129', min: 100, max: 129 },
  { id: '130-159', label: '$130 to $159', min: 130, max: 159 },
  { id: '160-999', label: '$160 and over', min: 160, max: 999 },
]

export interface Filters {
  gender?: Exclude<Gender, 'unisex'>
  collection?: CollectionId
  sale: boolean
  available: boolean
  q: string
  category: string[]
  brand: string[]
  color: string[]
  price: string[]
  size: string[]
}

export const facetKeys = ['category', 'brand', 'size', 'color', 'price'] as const
export type FacetKey = (typeof facetKeys)[number]

export function parseFilters(params: URLSearchParams): Filters {
  const list = (key: string) => params.get(key)?.split(',').filter(Boolean) ?? []
  const gender = params.get('gender')
  return {
    gender: gender === 'men' || gender === 'women' ? gender : undefined,
    collection: (params.get('collection') as CollectionId | null) ?? undefined,
    sale: params.get('sale') === '1',
    available: params.get('available') === '1',
    q: params.get('q') ?? '',
    category: list('category'),
    brand: list('brand'),
    color: list('color'),
    price: list('price'),
    size: list('size'),
  }
}

const normalise = (text: string) => text.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]+/g, '')

/** Every word must match somewhere, so "red nike" and "nike red" agree. */
export function searchProducts(products: Product[], query: string) {
  const words = normalise(query).split(/\s+/).filter(Boolean)
  if (!words.length) return products
  return products.filter((p) => {
    const text = normalise([p.brand, p.name, p.colorway, p.colors.join(' '), p.category, p.gender === 'unisex' ? 'men women unisex' : p.gender].join(' '))
    return words.every((word) => text.includes(word) || text.replaceAll(' ', '').includes(word))
  })
}

/** Values within one facet combine with OR; different facets combine with AND. */
export function filterProducts(products: Product[], f: Filters, ignore?: FacetKey) {
  const any = (key: FacetKey, test: (value: string) => boolean) =>
    key === ignore || f[key].length === 0 || f[key].some(test)
  return searchProducts(products, f.q).filter(
    (p) =>
      (!f.gender || p.gender === f.gender || p.gender === 'unisex') &&
      (!f.collection || p.collections.includes(f.collection)) &&
      (!f.sale || p.compareAt !== undefined) &&
      (!f.available || p.sizes.some((s) => s.stock > 0 && (!f.size.length || f.size.includes(String(s.size))))) &&
      any('category', (v) => p.category === v) &&
      any('brand', (v) => p.brand === v) &&
      any('color', (v) => p.colors.includes(v)) &&
      any('price', (v) => {
        const band = priceBands.find((b) => b.id === v)
        return !!band && p.price >= band.min && p.price <= band.max
      }) &&
      any('size', (v) => p.sizes.some((s) => String(s.size) === v && s.stock > 0)),
  )
}

export function facetCount(products: Product[], f: Filters, key: FacetKey, value: string) {
  return filterProducts(products, { ...f, [key]: [value] }).length
}

export function sortProducts(products: Product[], sort: SortId) {
  const list = [...products]
  switch (sort) {
    case 'newest': return list.sort((a, b) => b.released.localeCompare(a.released))
    case 'popular': return list.sort((a, b) => b.popularity - a.popularity)
    case 'price-asc': return list.sort((a, b) => a.price - b.price)
    case 'price-desc': return list.sort((a, b) => b.price - a.price)
    default: return list
  }
}
