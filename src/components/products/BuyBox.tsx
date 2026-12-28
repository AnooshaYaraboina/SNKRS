import { RotateCcw, Truck } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { useCatalog } from '../../hooks/useCatalog.ts'
import { useSizeSystem } from '../../hooks/useSizeSystem.ts'
import { buy } from '../../store/actions.ts'
import { addToCart } from '../../store/cart.ts'
import { preferences, savedSize } from '../../store/preferences.ts'
import { ui } from '../../store/ui.ts'
import type { Product } from '../../types/index.ts'
import { cx, formatPrice } from '../../utils/format.ts'
import { deliveryWindow, freeShippingFrom } from '../../utils/shipping.ts'
import { formatSize } from '../../utils/sizing.ts'
import { Link } from '../common/Link.tsx'
import { Price } from '../common/Price.tsx'
import { SizeGuide } from './SizeGuide.tsx'
import { SizePicker } from './SizePicker.tsx'
import { WishlistButton } from './WishlistButton.tsx'

export function BuyBox({ product }: { product: Product }) {
  const [size, setSize] = useState<number | null>(() => savedSize(product))
  const [error, setError] = useState(false)
  const [offscreen, setOffscreen] = useState(false)
  const [params, setParams] = useSearchParams()
  const [system] = useSizeSystem(product.gender)
  const navigate = useNavigate()
  const picker = useRef<HTMLDivElement>(null)
  const cta = useRef<HTMLButtonElement>(null)
  const siblings = useCatalog().filter((p) => p.style === product.style)
  const guideOpen = params.get('guide') === 'sizes'
  const covered = ui.use().panel !== null

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting))
    if (cta.current) observer.observe(cta.current)
    return () => observer.disconnect()
  }, [])

  const withSize = (action: (size: number) => void) => () => {
    if (size !== null) return action(size)
    setError(true)
    picker.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    picker.current?.querySelector<HTMLInputElement>('input:not(:disabled)')?.focus({ preventScroll: true })
  }
  const choose = (next: number) => {
    setSize(next)
    setError(false)
    preferences.set((p) => ({ ...p, size: next }))
  }
  // The guide is a history entry, so Back closes it instead of leaving the shoe.
  const openGuide = () => setParams({ guide: 'sizes' }, { preventScrollReset: true })
  const closeGuide = () => setParams({}, { replace: true, preventScrollReset: true })

  const add = withSize((s) => buy(product, s))
  const buyNow = withSize((s) => {
    addToCart(product, s)
    navigate('/checkout', { viewTransition: true })
  })

  return (
    <div>
      <p className="text-graphite">
        <Link to={`/shop?brand=${encodeURIComponent(product.brand)}`} className="link-quiet">
          {product.brand}
        </Link>
      </p>
      <h1 className="type-title mt-1 text-[clamp(2.25rem,3.4vw,3.5rem)]">
        {product.name.split(' ').map((word, i) => (
          <span key={i} className="whitespace-nowrap">
            {word}{' '}
          </span>
        ))}
      </h1>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <p>{product.colorway}</p>
        <Price price={product.price} compareAt={product.compareAt} className="type-name text-xl" />
      </div>

      {siblings.length > 1 && (
        <ul className="mt-5 grid grid-cols-4 gap-1.5" aria-label="Colours">
          {siblings.map((s) => (
            <li key={s.slug}>
              <Link
                to={`/product/${s.slug}`}
                preventScrollReset
                aria-label={s.colorway}
                aria-current={s.slug === product.slug ? 'true' : undefined}
                className="block h-18 border-b-3 border-transparent bg-plate p-1.5 transition-colors hover:border-ash aria-[current=true]:border-ink"
              >
                <img src={`/images/products/${s.slug}/cut-640.webp`} alt="" className="h-full w-full object-contain" />
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div ref={picker} className="mt-8">
        <SizePicker product={product} value={size} onChange={choose} error={error} onGuide={openGuide} />
      </div>

      <div className="mt-4 grid gap-2">
        <button ref={cta} type="button" className="btn btn-ink w-full" onClick={add}>
          Add to bag
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" className="btn btn-line px-3!" onClick={buyNow}>
            Buy now
          </button>
          <WishlistButton product={product} withLabel className="px-3!" />
        </div>
      </div>

      <ul className="mt-8 divide-y divide-line border-y border-line text-[0.9375rem]">
        <li className="flex gap-4 py-4">
          <Truck size={21} strokeWidth={1.5} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>
            Estimated delivery {deliveryWindow('standard')}
            <span className="block text-graphite">{product.price >= freeShippingFrom ? 'Free standard shipping' : `$12, or free from ${formatPrice(freeShippingFrom)}`}</span>
          </span>
        </li>
        <li className="flex gap-4 py-4">
          <RotateCcw size={21} strokeWidth={1.5} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>
            Free returns for 30 days
            <span className="block text-graphite">
              Unworn, in the original box.{' '}
              <Link to="/help/returns" className="link text-ink">
                How returns work
              </Link>
            </span>
          </span>
        </li>
      </ul>

      <SizeGuide open={guideOpen} onClose={closeGuide} product={product} size={size} />

      <AnimatePresence>
        {offscreen && !covered && !guideOpen && (
          <motion.div
            className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-line bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="min-w-0 flex-1">
              <p className="type-name truncate">{product.name}</p>
              <p className={cx('nums text-sm', error ? 'text-sale' : 'text-graphite')}>{size === null ? formatPrice(product.price) : `${formatPrice(product.price)}, size ${formatSize(size, system)}`}</p>
            </div>
            <button type="button" className="btn btn-ink px-6!" onClick={add}>
              {size === null ? 'Select size' : 'Add to bag'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
