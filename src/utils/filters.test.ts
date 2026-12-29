import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { products } from '../data/products.ts'
import { filterProducts, parseFilters, searchProducts, sortProducts } from './filters.ts'

const run = (query: string) => filterProducts(products, parseFilters(new URLSearchParams(query)))

describe('catalogue', () => {
  it('has unique slugs and every image on disk', () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length)
    for (const image of products.flatMap((p) => p.images)) {
      const files = [image.src, ...(image.srcSet?.split(', ').map((s) => s.split(' ')[0]) ?? [])]
      for (const file of files) expect(existsSync(`public${file}`), file).toBe(true)
    }
  })
})

describe('filters', () => {
  it('returns everything without filters', () => expect(run('')).toHaveLength(products.length))

  it('combines values with OR and facets with AND', () => {
    const nike = run('brand=Nike')
    const both = run('brand=Nike,PUMA')
    expect(both.length).toBeGreaterThan(nike.length)
    const narrowed = run('brand=Nike,PUMA&color=White')
    expect(narrowed.length).toBeGreaterThan(0)
    expect(narrowed.every((p) => ['Nike', 'PUMA'].includes(p.brand) && p.colors.includes('White'))).toBe(true)
  })

  it('only matches a size that is in stock', () => {
    const hits = run('size=9')
    expect(hits.length).toBeGreaterThan(0)
    expect(hits.every((p) => p.sizes.some((s) => s.size === 9 && s.stock > 0))).toBe(true)
  })

  it('includes unisex pairs for men and women, but not the other gender', () => {
    expect(run('gender=men').some((p) => p.gender === 'women')).toBe(false)
    expect(run('gender=women').some((p) => p.gender === 'unisex')).toBe(true)
  })

  it('respects price band edges and sale', () => {
    expect(run('price=0-99').every((p) => p.price < 100)).toBe(true)
    expect(run('sale=1').every((p) => p.compareAt! > p.price)).toBe(true)
  })
})

describe('search', () => {
  it('ignores word order and case', () => {
    const names = (q: string) => searchProducts(products, q).map((p) => p.slug)
    expect(names('RED nike')).toEqual(names('nike red'))
    expect(names('gel1130')).toContain('gel1130-gold')
    expect(names('zzzz')).toHaveLength(0)
  })
})

describe('sort', () => {
  it('orders by price without mutating the source', () => {
    const before = products.map((p) => p.slug)
    const sorted = sortProducts(products, 'price-asc').map((p) => p.price)
    expect(sorted).toEqual([...sorted].sort((a, b) => a - b))
    expect(products.map((p) => p.slug)).toEqual(before)
  })
})
