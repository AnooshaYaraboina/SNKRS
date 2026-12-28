import { formatPrice } from '../../utils/format.ts'

export function OrderTotals({ subtotal, shipping, shippingLabel }: { subtotal: number; shipping: number; shippingLabel: string }) {
  return (
    <dl className="nums space-y-2.5">
      <div className="flex justify-between">
        <dt>Subtotal</dt>
        <dd>{formatPrice(subtotal)}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt>{shippingLabel}</dt>
        <dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
      </div>
      <div className="type-name flex justify-between border-t border-line pt-3 text-xl">
        <dt>Total</dt>
        <dd>{formatPrice(subtotal + shipping)}</dd>
      </div>
      <p className="text-sm text-graphite">Taxes and duties are not included in this prototype.</p>
    </dl>
  )
}
