import { ArrowRight } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import { CartLineItem } from '../components/cart/CartLineItem.tsx'
import { FreeShippingBar } from '../components/cart/FreeShippingBar.tsx'
import { OrderTotals } from '../components/cart/OrderTotals.tsx'
import { EmptyState } from '../components/common/EmptyState.tsx'
import { Link } from '../components/common/Link.tsx'
import { ProductCard } from '../components/products/ProductCard.tsx'
import { useCatalog } from '../hooks/useCatalog.ts'
import { useTitle } from '../hooks/useTitle.ts'
import { cart, countItems, subtotalOf } from '../store/cart.ts'
import { sortProducts } from '../utils/filters.ts'
import { plural } from '../utils/format.ts'
import { deliveryWindow, shippingCost } from '../utils/shipping.ts'

export default function BagPage() {
  useTitle('Your bag')
  const lines = cart.use()
  const catalog = useCatalog()
  const subtotal = subtotalOf(lines)
  const others = sortProducts(catalog.filter((p) => !lines.some((l) => l.slug === p.slug)), 'popular').slice(0, 4)

  return (
    <div className="shell pt-8 pb-20 lg:pt-12 lg:pb-32">
      <h1 className="type-title text-[clamp(2.5rem,6vw,6rem)]">Your bag</h1>
      {lines.length === 0 ? (
        <EmptyState title="Nothing in the box" text="Pick a size on any pair and it will land here. Bags are kept on this device.">
          <Link to="/shop" className="btn btn-ink">
            Shop all sneakers
          </Link>
          <Link to="/saved" className="btn btn-line">
            See saved pairs
          </Link>
        </EmptyState>
      ) : (
        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_24rem] lg:gap-20">
          <div>
            <ul className="border-t-3 border-ink">
              <AnimatePresence initial={false}>
                {lines.map((line) => (
                  <CartLineItem key={line.id} line={line} large />
                ))}
              </AnimatePresence>
            </ul>
            <Link to="/shop" className="link mt-6 inline-block">
              Continue shopping
            </Link>
          </div>
          <aside aria-label="Order summary" className="space-y-6 self-start lg:sticky lg:top-26">
            <h2 className="type-name text-xl">Summary, {plural(countItems(lines), 'pair')}</h2>
            <FreeShippingBar subtotal={subtotal} />
            <OrderTotals subtotal={subtotal} shipping={shippingCost(subtotal)} shippingLabel="Shipping estimate" />
            <p className="text-sm">Order today for delivery {deliveryWindow('standard')}. Returns are free for 30 days.</p>
            <Link to="/checkout" className="btn btn-ink w-full">
              Checkout <ArrowRight size={18} className="nudge" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      )}
      <section aria-labelledby="more" className="mt-20 lg:mt-32">
        <h2 id="more" className="type-title mb-8 text-[clamp(1.75rem,3vw,2.75rem)]">
          Often picked up on the way out
        </h2>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-x-5">
          {others.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
