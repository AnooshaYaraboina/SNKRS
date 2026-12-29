import { formatPrice } from '../../utils/format.ts'
import { freeShippingFrom } from '../../utils/shipping.ts'

export function FreeShippingBar({ subtotal }: { subtotal: number }) {
  const left = freeShippingFrom - subtotal
  return (
    <div>
      <p className="text-sm">{left > 0 ? `${formatPrice(left)} away from free standard shipping` : 'Standard shipping is free on this order'}</p>
      <div className="mt-2 h-1 bg-line" aria-hidden="true">
        <div className="h-full origin-left bg-ink transition-transform duration-500 ease-out" style={{ transform: `scaleX(${Math.min(1, subtotal / freeShippingFrom)})` }} />
      </div>
    </div>
  )
}
