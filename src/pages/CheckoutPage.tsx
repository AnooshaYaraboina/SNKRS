import { useRef, useState, type ChangeEvent } from 'react'
import { useNavigate } from 'react-router'
import { OrderTotals } from '../components/cart/OrderTotals.tsx'
import { ChoiceRow } from '../components/checkout/ChoiceRow.tsx'
import { Field } from '../components/checkout/Field.tsx'
import { Step } from '../components/checkout/Step.tsx'
import { EmptyState } from '../components/common/EmptyState.tsx'
import { Link } from '../components/common/Link.tsx'
import { useTitle } from '../hooks/useTitle.ts'
import { submitDemoOrder } from '../services/orders.ts'
import { cart, clearCart, countItems, subtotalOf } from '../store/cart.ts'
import { demoOrders } from '../store/preferences.ts'
import type { CartLine } from '../types/index.ts'
import { countries, emptyForm, postcodeExample, validateField, validateFields, type CheckoutForm, type FormErrors } from '../utils/checkout.ts'
import { formatPrice, plural } from '../utils/format.ts'
import { deliveryWindow, shippingCost, shippingMethods, type ShippingId } from '../utils/shipping.ts'
import { defaultSystem, formatSize } from '../utils/sizing.ts'

const payments = [
  { id: 'card', title: 'Card', detail: 'Visa, Mastercard, Amex' },
  { id: 'wallet', title: 'Digital wallet', detail: 'Apple Pay, Google Pay' },
  { id: 'delivery', title: 'Pay on delivery', detail: 'Cash or card at the door' },
]
const fieldsByStep: Record<number, (keyof CheckoutForm)[]> = {
  1: ['email', 'phone'],
  2: ['firstName', 'lastName', 'address', 'city', 'region', 'postcode'],
}

export default function CheckoutPage() {
  useTitle('Checkout')
  const lines = cart.use()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [reached, setReached] = useState(1)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [moreAddress, setMoreAddress] = useState(false)
  const [shipping, setShipping] = useState<ShippingId>('standard')
  const [payment, setPayment] = useState('card')
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  const subtotal = subtotalOf(lines)
  const shippingPrice = shippingCost(subtotal, shipping)

  if (!lines.length && !sending) {
    return (
      <div className="shell py-16">
        <EmptyState page title="Nothing to check out" text="Your bag is empty. Add a pair and come back.">
          <Link to="/shop" className="btn btn-ink">
            Shop all sneakers
          </Link>
        </EmptyState>
      </div>
    )
  }

  const goTo = (next: number) => {
    setStep(next)
    setReached((r) => Math.max(r, next))
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`#step-${next}`)?.focus())
  }
  const advance = () => {
    const found = validateFields(fieldsByStep[step] ?? [], form)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return document.getElementById(first)?.focus()
    goTo(Math.max(step + 1, reached))
  }
  const bind = (name: keyof CheckoutForm) => ({
    name,
    value: form[name],
    error: errors[name],
    onChange: (e: ChangeEvent<HTMLInputElement>) => {
      setForm({ ...form, [name]: e.target.value })
      if (errors[name]) setErrors({ ...errors, [name]: undefined })
    },
    // Check on leaving a field, never while someone is still typing.
    onBlur: () => form[name] && setErrors({ ...errors, [name]: validateField(name, form) }),
  })
  const placeOrder = async () => {
    setSending(true)
    setFailed(false)
    try {
      const order = await submitDemoOrder({ lines, shippingMethod: shipping, paymentMethod: payment, total: subtotal + shippingPrice })
      demoOrders.set((orders) => [order, ...orders].slice(0, 10))
      clearCart()
      navigate('/checkout/complete', { replace: true, viewTransition: true })
    } catch {
      setSending(false)
      setFailed(true)
    }
  }

  const state = (n: number) => (n === step ? 'current' : n <= reached ? 'done' : 'later') as 'current' | 'done' | 'later'
  const method = shippingMethods.find((m) => m.id === shipping)!
  const chosenPayment = payments.find((p) => p.id === payment)!
  const next = (label: string) => (
    <button type="submit" className="btn btn-ink mt-6 w-full sm:w-auto">
      {label}
    </button>
  )

  return (
    <div ref={root} className="shell pt-8 pb-20 lg:pt-12 lg:pb-32">
      <h1 className="type-title text-[clamp(2.5rem,6vw,6rem)]">Checkout</h1>
      <p className="mt-4 max-w-2xl bg-plate px-4 py-3 text-sm">
        This is a working prototype of a checkout. No payment is taken, no order is sent, and your details stay on this page.
      </p>

      <details className="mt-6 border-y border-line lg:hidden">
        <summary className="flex min-h-14 list-none items-center justify-between font-medium [&::-webkit-details-marker]:hidden">
          <span className="link">Show order, {plural(countItems(lines), 'pair')}</span>
          <span className="nums">{formatPrice(subtotal + shippingPrice)}</span>
        </summary>
        <Summary lines={lines} />
      </details>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_24rem] lg:gap-20">
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            if (step === 5) void placeOrder()
            else advance()
          }}
        >
          <Step number={1} title="Contact" state={state(1)} summary={[form.email, form.phone].filter(Boolean).join(', ')} onEdit={() => goTo(1)}>
            <div className="grid gap-5">
              <Field {...bind('email')} label="Email" type="email" autoComplete="email" inputMode="email" hint="Checking out as a guest. No account needed." />
              <Field {...bind('phone')} label="Phone" type="tel" autoComplete="tel" required={false} hint="Only so a courier could reach you on the day." />
            </div>
            {next('Continue to delivery')}
          </Step>

          <Step number={2} title="Delivery address" state={state(2)} summary={`${form.firstName} ${form.lastName}, ${[form.address, form.address2, form.city, form.region, form.postcode, form.country].filter(Boolean).join(', ')}`} onEdit={() => goTo(2)}>
            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              <Field {...bind('firstName')} label="First name" autoComplete="given-name" className="max-xs:col-span-2" />
              <Field {...bind('lastName')} label="Last name" autoComplete="family-name" className="max-xs:col-span-2" />
              <div className="col-span-2">
                <label htmlFor="country" className="mb-1.5 block text-sm font-medium">
                  Country
                </label>
                <select id="country" className="field" autoComplete="country-name" value={form.country} onChange={(e) => {
                  setForm({ ...form, country: e.target.value })
                  setErrors({ ...errors, postcode: undefined })
                }}>
                  {countries.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <Field {...bind('address')} label="Street address" autoComplete="address-line1" className="col-span-2" />
              {moreAddress ? (
                <Field {...bind('address2')} label="Flat, suite or unit" autoComplete="address-line2" required={false} className="col-span-2" autoFocus />
              ) : (
                <button type="button" className="link col-span-2 justify-self-start text-sm" onClick={() => setMoreAddress(true)}>
                  Add flat, suite or unit
                </button>
              )}
              <Field {...bind('city')} label="Town or city" autoComplete="address-level2" className="col-span-2" />
              <Field {...bind('region')} label="State or region" autoComplete="address-level1" />
              <Field {...bind('postcode')} label="Postcode" autoComplete="postal-code" placeholder={postcodeExample(form.country)} />
            </div>
            {next('Continue to shipping')}
          </Step>

          <Step number={3} title="Shipping method" state={state(3)} summary={`${method.name}, estimated ${deliveryWindow(shipping)}`} onEdit={() => goTo(3)}>
            <div className="grid gap-2" role="radiogroup" aria-label="Shipping method">
              {shippingMethods.map((m) => {
                const price = shippingCost(subtotal, m.id)
                return <ChoiceRow key={m.id} name="shipping" value={m.id} checked={shipping === m.id} onChange={() => setShipping(m.id)} title={m.name} detail={`Estimated ${deliveryWindow(m.id)}`} aside={price ? formatPrice(price) : 'Free'} />
              })}
            </div>
            {next('Continue to payment')}
          </Step>

          <Step number={4} title="Payment method" state={state(4)} summary={chosenPayment.title} onEdit={() => goTo(4)}>
            <div className="grid gap-2" role="radiogroup" aria-label="Payment method">
              {payments.map((p) => (
                <ChoiceRow key={p.id} name="payment" value={p.id} checked={payment === p.id} onChange={() => setPayment(p.id)} title={p.title} detail={p.detail} />
              ))}
            </div>
            <p className="mt-4 text-sm text-graphite">Choosing a method shows how this step works. Card details are not requested, because no payment provider is connected.</p>
            {next('Review order')}
          </Step>

          <Step number={5} title="Review" state={state(5)} onEdit={() => goTo(5)}>
            <p className="max-w-prose">
              {plural(countItems(lines), 'pair')} to {form.city || 'your address'} by {method.name.toLowerCase()} shipping, estimated {deliveryWindow(shipping)}. Check the sizes one last time:
            </p>
            <Summary lines={lines} />
            {failed && (
              <p role="alert" className="mb-3 font-medium text-sale">
                The demo order could not be created. Your bag is unchanged, so try again.
              </p>
            )}
            <button type="submit" disabled={sending} className="btn btn-ink w-full">
              {sending ? 'Placing demo order' : `Place demo order, ${formatPrice(subtotal + shippingPrice)}`}
            </button>
            <p className="mt-3 text-sm text-graphite">You will not be charged and nothing will be shipped.</p>
          </Step>
        </form>

        <aside aria-label="Order summary" className="hidden self-start lg:sticky lg:top-26 lg:block">
          <div className="flex items-baseline justify-between">
            <h2 className="type-name text-xl">Your order</h2>
            <Link to="/bag" className="link text-sm">
              Edit bag
            </Link>
          </div>
          <Summary lines={lines} />
          <OrderTotals subtotal={subtotal} shipping={shippingPrice} shippingLabel={`${method.name} shipping`} />
        </aside>
      </div>
    </div>
  )
}

function Summary({ lines }: { lines: CartLine[] }) {
  return (
    <ul className="divide-y divide-line py-3">
      {lines.map((line) => (
        <li key={line.id} className="flex items-center gap-4 py-3">
          <span className="block h-18 w-20 shrink-0 bg-plate p-1.5">
            <img src={line.image} alt="" className="h-full w-full object-contain" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="type-name block">{line.name}</span>
            <span className="block text-sm text-graphite">
              Size {formatSize(line.size, defaultSystem(line.gender))}, qty {line.quantity}
            </span>
          </span>
          <span className="nums">{formatPrice(line.price * line.quantity)}</span>
        </li>
      ))}
    </ul>
  )
}
