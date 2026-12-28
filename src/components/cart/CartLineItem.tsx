import { Minus, Plus } from 'lucide-react'
import { motion } from 'motion/react'
import { removeWithUndo } from '../../store/actions.ts'
import { setQuantity } from '../../store/cart.ts'
import type { CartLine } from '../../types/index.ts'
import { useSizeSystem } from '../../hooks/useSizeSystem.ts'
import { formatPrice } from '../../utils/format.ts'
import { formatSize } from '../../utils/sizing.ts'
import { Link } from '../common/Link.tsx'
import { Price } from '../common/Price.tsx'

export function CartLineItem({ line, onNavigate, large }: { line: CartLine; onNavigate?: () => void; large?: boolean }) {
  const [system] = useSizeSystem(line.gender)
  const max = line.quantity >= line.maxQuantity
  return (
    <motion.li layout="position" className="flex gap-4 border-b border-line py-5 sm:gap-6" exit={{ opacity: 0, x: 40 }} transition={{ duration: 0.28 }}>
      <Link to={`/product/${line.slug}`} onClick={onNavigate} tabIndex={-1} aria-hidden="true" className={large ? 'stage aspect-square w-28 shrink-0 p-2.5 sm:w-44 sm:p-4' : 'stage aspect-square w-26 shrink-0 p-2'}>
        <img src={line.image} alt="" className="h-full w-full object-contain" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm text-graphite">{line.brand}</p>
            <h3 className={large ? 'type-name text-lg' : 'type-name'}>
              <Link to={`/product/${line.slug}`} onClick={onNavigate}>
                {line.name}
              </Link>
            </h3>
            <p className="text-sm text-graphite">{line.colorway}</p>
            <p className="mt-1 text-sm">Size {formatSize(line.size, system)}</p>
          </div>
          <Price price={line.price * line.quantity} compareAt={line.compareAt && line.compareAt * line.quantity} className="type-name shrink-0 flex-col items-end" />
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center border border-ash" role="group" aria-label={`Quantity of ${line.name}`}>
            <button type="button" className="grid h-10 w-10 place-items-center disabled:text-ash" disabled={line.quantity === 1} aria-label="Decrease quantity" onClick={() => setQuantity(line.id, line.quantity - 1)}>
              <Minus size={16} />
            </button>
            <motion.span key={line.quantity} className="nums w-6 text-center" aria-live="polite" initial={{ y: -5, opacity: 0.3 }} animate={{ y: 0, opacity: 1 }}>
              {line.quantity}
            </motion.span>
            <button type="button" className="grid h-10 w-10 place-items-center disabled:text-ash" disabled={max} aria-label="Increase quantity" onClick={() => setQuantity(line.id, line.quantity + 1)}>
              <Plus size={16} />
            </button>
          </div>
          <button type="button" className="link min-h-6 text-sm" aria-label={`Remove ${line.name}, ${line.colorway}`} onClick={() => removeWithUndo(line)}>
            Remove
          </button>
        </div>
        {max && <p className="mt-2 text-sm text-graphite">That is all of this size ({formatPrice(line.price)} each).</p>}
      </div>
    </motion.li>
  )
}
