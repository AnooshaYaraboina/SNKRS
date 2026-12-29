export const freeShippingFrom = 150

export const shippingMethods = [
  { id: 'standard', name: 'Standard', price: 12, days: [4, 6] },
  { id: 'express', name: 'Express', price: 25, days: [1, 2] },
] as const

export type ShippingId = (typeof shippingMethods)[number]['id']

export function shippingCost(subtotal: number, id: ShippingId = 'standard') {
  if (subtotal === 0) return 0
  if (id === 'standard' && subtotal >= freeShippingFrom) return 0
  return shippingMethods.find((method) => method.id === id)!.price
}

export function addBusinessDays(from: Date, days: number) {
  const date = new Date(from)
  for (let left = days; left > 0; ) {
    date.setDate(date.getDate() + 1)
    if (date.getDay() % 6 !== 0) left--
  }
  return date
}

const day = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

export function deliveryWindow(id: ShippingId, from = new Date()) {
  const [min, max] = shippingMethods.find((method) => method.id === id)!.days
  return `${day.format(addBusinessDays(from, min))} to ${day.format(addBusinessDays(from, max))}`
}
