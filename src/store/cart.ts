import type { CartLine, Product } from '../types/index.ts'
import { createStore } from './createStore.ts'

const isLines = (value: unknown): value is CartLine[] =>
  Array.isArray(value) && value.every((l) => l && typeof l.id === 'string' && l.quantity > 0 && typeof l.price === 'number')

export const cart = createStore<CartLine[]>([], { key: 'snkrs.bag.v1', valid: isLines })

export const lineId = (slug: string, size: number) => `${slug}__${size}`

export function addToCart(product: Product, size: number) {
  const stock = product.sizes.find((s) => s.size === size)?.stock ?? 0
  if (stock < 1) return
  const id = lineId(product.slug, size)
  cart.set((lines) => {
    if (lines.some((l) => l.id === id)) {
      return lines.map((l) => (l.id === id ? { ...l, quantity: Math.min(l.quantity + 1, stock) } : l))
    }
    const { slug, brand, name, colorway, price, compareAt, gender, tone } = product
    const image = `/images/products/${slug}/cut-640.webp`
    return [{ id, slug, size, quantity: 1, maxQuantity: stock, brand, name, colorway, price, compareAt, gender, tone, image }, ...lines]
  })
}

export const setQuantity = (id: string, quantity: number) =>
  cart.set((lines) => lines.map((l) => (l.id === id ? { ...l, quantity: Math.max(1, Math.min(quantity, l.maxQuantity)) } : l)))

export const removeLine = (id: string) => cart.set((lines) => lines.filter((l) => l.id !== id))

export const restoreLine = (line: CartLine) => cart.set((lines) => (lines.some((l) => l.id === line.id) ? lines : [line, ...lines]))

export const clearCart = () => cart.set(() => [])

export const countItems = (lines: CartLine[]) => lines.reduce((sum, l) => sum + l.quantity, 0)

export const subtotalOf = (lines: CartLine[]) => lines.reduce((sum, l) => sum + l.price * l.quantity, 0)
