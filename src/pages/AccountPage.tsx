import { EmptyState } from '../components/common/EmptyState.tsx'
import { Link } from '../components/common/Link.tsx'
import { useTitle } from '../hooks/useTitle.ts'
import { demoOrders, preferences } from '../store/preferences.ts'
import { cx, formatPrice, plural } from '../utils/format.ts'
import { allSizes, convertSize, formatSize, sizeSystems } from '../utils/sizing.ts'

const day = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' })

export default function AccountPage() {
  useTitle('Account')
  const { size, system: chosen } = preferences.use()
  const orders = demoOrders.use()
  const system = chosen ?? 'US M'
  return (
    <div className="shell pt-8 pb-20 lg:pt-12 lg:pb-32">
      <h1 className="type-title text-[clamp(2.5rem,6vw,6rem)]">Account</h1>
      <p className="mt-3 max-w-xl text-graphite">Sign-in needs a server, so this prototype keeps your fit and demo orders on this device instead.</p>

      <div className="mt-10 grid gap-14 lg:grid-cols-2 lg:gap-20">
        <section aria-labelledby="fit">
          <h2 id="fit" className="type-name border-t-3 border-ink pt-4 text-xl">
            Your size
          </h2>
          <p className="mt-2 text-graphite">We will preselect it wherever it is in stock.</p>
          <div className="mt-4 flex border-b border-line text-sm" role="group" aria-label="Size system">
            {sizeSystems.map((s) => (
              <button key={s} type="button" aria-pressed={s === system} onClick={() => preferences.set((p) => ({ ...p, system: s }))} className={cx('-mb-px min-h-11 flex-1 border-b-3', s === system ? 'border-ink font-semibold' : 'border-transparent text-graphite hover:text-ink')}>
                {s}
              </button>
            ))}
          </div>
          <div className="nums mt-3 grid grid-cols-5 gap-1.5">
            {allSizes.map((s) => (
              <button key={s} type="button" aria-pressed={s === size} aria-label={formatSize(s, system)} onClick={() => preferences.set((p) => ({ ...p, size: s === size ? null : s }))} className={cx('h-12 border transition-colors', s === size ? 'border-ink bg-ink text-white' : 'border-ash hover:border-ink')}>
                {convertSize(s, system)}
              </button>
            ))}
          </div>
          <Link to="/help/sizing" className="link mt-5 inline-block text-sm">
            Measure your feet
          </Link>
        </section>

        <section aria-labelledby="orders">
          <h2 id="orders" className="type-name border-t-3 border-ink pt-4 text-xl">
            Demo orders
          </h2>
          {orders.length === 0 ? (
            <EmptyState title="No orders yet" text="Finish the demo checkout and it will show up here." />
          ) : (
            <ul className="divide-y divide-line">
              {orders.map((order) => (
                <li key={order.reference} className="flex items-center gap-5 py-5">
                  <span className="stage block h-20 w-24 shrink-0 p-2" style={{ '--tone': order.items[0].tone } as React.CSSProperties}>
                    <img src={order.items[0].image} alt="" className="h-full w-full object-contain" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="type-name block">{order.items.map((i) => i.name).join(', ')}</span>
                    <span className="block text-sm text-graphite">
                      {order.reference}, {day.format(new Date(order.placedAt))}, {plural(order.items.reduce((n, i) => n + i.quantity, 0), 'pair')}
                    </span>
                  </span>
                  <span className="nums">{formatPrice(order.total)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
