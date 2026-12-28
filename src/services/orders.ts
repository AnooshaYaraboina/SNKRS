import type { CartLine } from '../types/index.ts'

export interface OrderDraft {
  lines: CartLine[]
  shippingMethod: string
  paymentMethod: string
  total: number
}

export interface DemoOrder {
  reference: string
  placedAt: string
  total: number
  items: { name: string; size: number; quantity: number; image: string; tone: string }[]
}

/**
 * Prototype stand-in for `POST /orders`. Nothing leaves the browser, no payment
 * is taken, and contact or address details are never passed in or stored.
 */
export async function submitDemoOrder(draft: OrderDraft): Promise<DemoOrder> {
  return {
    reference: `DEMO-${crypto.randomUUID().slice(0, 6).toUpperCase()}`,
    placedAt: new Date().toISOString(),
    total: draft.total,
    items: draft.lines.map(({ name, size, quantity, image, tone }) => ({ name, size, quantity, image, tone })),
  }
}
