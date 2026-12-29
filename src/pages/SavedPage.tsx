import { AnimatePresence, motion } from 'motion/react'
import { EmptyState } from '../components/common/EmptyState.tsx'
import { Link } from '../components/common/Link.tsx'
import { ProductCard } from '../components/products/ProductCard.tsx'
import { useCatalog } from '../hooks/useCatalog.ts'
import { useSizeSystem } from '../hooks/useSizeSystem.ts'
import { useTitle } from '../hooks/useTitle.ts'
import { buy } from '../store/actions.ts'
import { savedSize } from '../store/preferences.ts'
import { openQuickView } from '../store/ui.ts'
import { toggleWishlist, wishlist } from '../store/wishlist.ts'
import type { Product } from '../types/index.ts'
import { plural } from '../utils/format.ts'
import { formatSize } from '../utils/sizing.ts'

export default function SavedPage() {
  useTitle('Saved pairs')
  const catalog = useCatalog()
  const saved = wishlist.use().flatMap((slug) => catalog.find((p) => p.slug === slug) ?? [])
  return (
    <div className="shell pt-8 pb-20 lg:pt-12 lg:pb-32">
      <h1 className="type-title text-[clamp(2.5rem,6vw,6rem)]">Saved pairs</h1>
      {saved.length === 0 ? (
        <EmptyState title="Nothing saved yet" text="Tap the heart on any shoe to keep it here while you decide.">
          <Link to="/shop?collection=trending" className="btn btn-ink">
            See what is trending
          </Link>
        </EmptyState>
      ) : (
        <>
          <p className="mt-3 mb-8 text-graphite">{plural(saved.length, 'pair')}, kept on this device</p>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-x-5">
            <AnimatePresence initial={false} mode="popLayout">
              {saved.map((product) => (
                <motion.li key={product.slug} layout exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.3 }} className="flex flex-col">
                  <ProductCard product={product} className="flex-1" />
                  <MoveToBag product={product} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </>
      )}
    </div>
  )
}

/** With a known size it moves in one step; otherwise it asks for one. */
function MoveToBag({ product }: { product: Product }) {
  const [system] = useSizeSystem(product.gender)
  const size = savedSize(product)
  return (
    <button
      type="button"
      className="btn btn-line mt-4 w-full px-2!"
      onClick={() => {
        if (size === null) return openQuickView(product)
        buy(product, size)
        toggleWishlist(product.slug)
      }}
    >
      {size === null ? 'Choose a size' : `Move to bag, ${formatSize(size, system)}`}
    </button>
  )
}
