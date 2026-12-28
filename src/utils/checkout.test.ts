import { describe, expect, it } from 'vitest'
import { products } from '../data/products.ts'
import { addToCart, cart, lineId, setQuantity, subtotalOf } from '../store/cart.ts'
import { emptyForm, validateField, validateFields } from './checkout.ts'
import { addBusinessDays, shippingCost } from './shipping.ts'
import { convertSize } from './sizing.ts'

describe('checkout validation', () => {
  it('flags empty required fields and accepts an empty phone', () => {
    expect(Object.keys(validateFields(['email', 'phone', 'city'], emptyForm))).toEqual(['email', 'city'])
  })
  it('checks postcodes per country', () => {
    expect(validateField('postcode', { ...emptyForm, country: 'India', postcode: '560001' })).toBeUndefined()
    expect(validateField('postcode', { ...emptyForm, country: 'Canada', postcode: '560001' })).toMatch('M5V')
  })
})

describe('shipping', () => {
  it('is free on standard from the threshold, never on express', () => {
    expect([shippingCost(149), shippingCost(150), shippingCost(150, 'express'), shippingCost(0)]).toEqual([12, 0, 25, 0])
  })
  it('skips weekends', () => {
    expect(addBusinessDays(new Date(2026, 0, 2), 1).getDate()).toBe(5)
  })
})

describe('sizes', () => {
  it('converts from US men', () => {
    expect([convertSize(9, 'US W'), convertSize(9, 'UK'), convertSize(9, 'EU'), convertSize(9, 'CM')]).toEqual([10.5, 8, 42.5, 27])
  })
})

describe('bag', () => {
  it('merges the same size, separates others and caps at stock', () => {
    const product = products[0]
    const [a, b] = product.sizes.filter((s) => s.stock > 0)
    const gone = product.sizes.find((s) => s.stock === 0)
    addToCart(product, a.size)
    addToCart(product, a.size)
    addToCart(product, b.size)
    if (gone) addToCart(product, gone.size)
    expect(cart.get()).toHaveLength(2)
    setQuantity(lineId(product.slug, a.size), 999)
    expect(cart.get().find((l) => l.size === a.size)?.quantity).toBe(a.stock)
    setQuantity(lineId(product.slug, a.size), 0)
    expect(subtotalOf(cart.get())).toBe(product.price * 2)
  })
})
