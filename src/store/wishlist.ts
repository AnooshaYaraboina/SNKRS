import { createStore } from './createStore.ts'

export const isStrings = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((v) => typeof v === 'string')

export const wishlist = createStore<string[]>([], { key: 'snkrs.saved.v1', valid: isStrings })

export const toggleWishlist = (slug: string) =>
  wishlist.set((list) => (list.includes(slug) ? list.filter((s) => s !== slug) : [slug, ...list]))
