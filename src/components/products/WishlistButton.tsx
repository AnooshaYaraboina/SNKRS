import { Heart } from 'lucide-react'
import { motion } from 'motion/react'
import { showToast } from '../../store/ui.ts'
import { toggleWishlist, wishlist } from '../../store/wishlist.ts'
import type { Product } from '../../types/index.ts'
import { cx } from '../../utils/format.ts'

export function WishlistButton({ product, className, withLabel }: { product: Product; className?: string; withLabel?: boolean }) {
  const saved = wishlist.use().includes(product.slug)
  const onClick = () => {
    toggleWishlist(product.slug)
    showToast(saved ? `${product.name} removed from saved pairs` : `${product.name} saved`)
  }
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={saved}
      aria-label={withLabel ? undefined : `Save ${product.brand} ${product.name}, ${product.colorway}`}
      className={cx(withLabel ? 'btn btn-line' : 'icon-btn', className)}
    >
      <motion.span key={String(saved)} className="grid" initial={saved ? { scale: 0.4 } : false} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 520, damping: 14 }}>
        <Heart size={21} strokeWidth={1.6} fill={saved ? 'currentColor' : 'none'} />
      </motion.span>
      {withLabel && (saved ? 'Saved' : 'Save for later')}
    </button>
  )
}
