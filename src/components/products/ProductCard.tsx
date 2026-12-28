import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useLocation, useViewTransitionState } from 'react-router'
import { buy } from '../../store/actions.ts'
import { useCatalog } from '../../hooks/useCatalog.ts'
import { useSizeSystem } from '../../hooks/useSizeSystem.ts'
import { openQuickView } from '../../store/ui.ts'
import type { Product } from '../../types/index.ts'
import { cx, plural } from '../../utils/format.ts'
import { convertSize, formatSize } from '../../utils/sizing.ts'
import { Link } from '../common/Link.tsx'
import { Price } from '../common/Price.tsx'
import { WishlistButton } from './WishlistButton.tsx'

interface Props {
  product: Product
  sizes?: string
  /** `tone` fills the plate with the shoe's own colour. */
  tone?: boolean
  className?: string
  plateClass?: string
}

function flag(product: Product) {
  if (product.compareAt) return `Save ${Math.round((1 - product.price / product.compareAt) * 100)}%`
  if (product.collections.includes('limited')) return 'Limited'
  if (product.collections.includes('new')) return 'New'
}

export function ProductCard({ product, sizes = '(min-width: 1024px) 25vw, 50vw', tone, className, plateClass = 'aspect-[5/6]' }: Props) {
  const [active, setActive] = useState(false)
  const [clicked, setClicked] = useState(false)
  const to = `/product/${product.slug}`
  const onProductPage = useLocation().pathname.startsWith('/product/')
  const morph = useViewTransitionState(to) && clicked && !onProductPage
  const siblings = useCatalog().filter((p) => p.style === product.style)
  const [cut, photo] = product.images
  const label = flag(product)

  return (
    <article className={cx('group relative flex flex-col', className)} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(true)} onFocus={() => setActive(true)}>
      <div
        className={cx('stage relative overflow-hidden', plateClass)}
        style={{ '--tone': tone ? product.tone : undefined, viewTransitionName: morph ? 'product-stage' : undefined } as React.CSSProperties}
      >
        <img
          src={cut.src}
          srcSet={cut.srcSet}
          sizes={sizes}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-contain p-[8%] transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {active && (
          <img
            src={photo.src}
            srcSet={photo.srcSet}
            sizes={sizes}
            alt=""
            className="absolute inset-0 hidden h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-fine:block"
          />
        )}
        {active && <QuickSizes product={product} />}
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="type-name">
            <Link to={to} onClick={() => setClicked(true)} className="after:absolute after:inset-0">
              <span className="block text-sm font-normal text-graphite">{product.brand}</span>
              {product.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-sm text-graphite">{product.colorway}</p>
        </div>
        <Price price={product.price} compareAt={product.compareAt} className="type-name shrink-0 justify-end text-right max-sm:flex-col max-sm:items-end" />
      </div>

      {siblings.length > 1 && (
        <ul className="relative z-10 mt-2.5 flex items-center gap-1.5 self-start" aria-label={plural(siblings.length, 'colour')}>
          {siblings.map((s) => (
            <li key={s.slug}>
              <Link
                to={`/product/${s.slug}`}
                aria-label={s.colorway}
                title={s.colorway}
                className={cx('grid h-6 w-9 place-items-center bg-plate', s.slug === product.slug && 'shadow-[inset_0_-2px_0_var(--color-ink)]')}
              >
                <img src={`/images/products/${s.slug}/cut-640.webp`} alt="" loading="lazy" className="h-full w-full object-contain p-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      )}

      {label && (
        <span className={cx('type-name pointer-events-none absolute top-3 left-3 bg-white px-1.5 py-0.5 text-sm', product.compareAt !== undefined && 'text-sale')}>{label}</span>
      )}
      <WishlistButton product={product} className="absolute! top-1 right-1 z-20 transition-colors pointer-fine:group-hover:bg-white" />
      <button
        type="button"
        onClick={() => openQuickView(product)}
        aria-label={`Choose a size for ${product.brand} ${product.name}`}
        className="icon-btn absolute! top-12 right-1 z-20 pointer-fine:hidden"
      >
        <Plus size={22} strokeWidth={1.6} />
      </button>
    </article>
  )
}

/** Desktop quick add: every size in the box, one click to the bag. */
function QuickSizes({ product }: { product: Product }) {
  const [system] = useSizeSystem(product.gender)
  return (
    <div className="absolute inset-x-0 bottom-0 z-20 hidden translate-y-full bg-white p-3 opacity-0 transition duration-300 ease-out group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 pointer-fine:block">
      <div className="mb-1.5 flex items-baseline justify-between text-sm">
        <span>Add your size, {system}</span>
        <button type="button" className="link" onClick={() => openQuickView(product)}>
          Quick view
        </button>
      </div>
      <ul className="nums grid grid-cols-6 text-sm">
        {product.sizes.map(({ size, stock }) => (
          <li key={size}>
            <button
              type="button"
              disabled={stock === 0}
              onClick={() => buy(product, size)}
              aria-label={`Add ${formatSize(size, system)} to bag`}
              className="h-8 w-full transition-colors hover:bg-ink hover:text-white disabled:bg-transparent disabled:text-ash disabled:line-through"
            >
              {convertSize(size, system)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
