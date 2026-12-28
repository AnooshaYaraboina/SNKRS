import { ArrowRight, Check } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { cart, countItems, subtotalOf } from '../../store/cart.ts'
import { closePanel, ui } from '../../store/ui.ts'
import { useSizeSystem } from '../../hooks/useSizeSystem.ts'
import type { CartLine } from '../../types/index.ts'
import { formatPrice, plural } from '../../utils/format.ts'
import { formatSize } from '../../utils/sizing.ts'
import { EmptyState } from '../common/EmptyState.tsx'
import { Link } from '../common/Link.tsx'
import { Overlay, PanelHeader } from '../common/Overlay.tsx'
import { CartLineItem } from './CartLineItem.tsx'
import { FreeShippingBar } from './FreeShippingBar.tsx'

export function CartDrawer() {
  const { panel, justAdded } = ui.use()
  const lines = cart.use()
  const added = lines.find((line) => line.id === justAdded)
  const subtotal = subtotalOf(lines)

  return (
    <Overlay open={panel === 'bag'} onClose={closePanel} label="Shopping bag">
      <PanelHeader title={lines.length ? `Bag, ${plural(countItems(lines), 'pair')}` : 'Bag'} onClose={closePanel} />
      {added && <Confirmation line={added} />}
      {lines.length === 0 ? (
        <EmptyState title="Nothing in the box" text="Pick a size on any pair and it will land here.">
          <Link to="/shop" onClick={closePanel} className="btn btn-ink">
            Shop all sneakers
          </Link>
        </EmptyState>
      ) : (
        <>
          <ul className="flex-1 px-5">
            <AnimatePresence initial={false}>
              {lines.map((line) => (
                <CartLineItem key={line.id} line={line} onNavigate={closePanel} />
              ))}
            </AnimatePresence>
          </ul>
          <div className="sticky bottom-0 space-y-4 border-t border-line bg-white p-5">
            <FreeShippingBar subtotal={subtotal} />
            <p className="type-name flex justify-between text-lg">
              Subtotal <span className="nums">{formatPrice(subtotal)}</span>
            </p>
            <Link to="/checkout" onClick={closePanel} className="btn btn-ink w-full">
              Checkout <ArrowRight size={18} className="nudge" aria-hidden="true" />
            </Link>
            <Link to="/bag" onClick={closePanel} className="btn btn-line w-full">
              View bag
            </Link>
          </div>
        </>
      )}
    </Overlay>
  )
}

/** The shoe slides onto its own colour, so what was added is unmistakable. */
function Confirmation({ line }: { line: CartLine }) {
  const [system] = useSizeSystem(line.gender)
  return (
    <div role="status" className="stage relative h-40 shrink-0 overflow-hidden" style={{ '--tone': line.tone } as React.CSSProperties}>
      <motion.img
        src={line.image}
        alt=""
        className="absolute top-1/2 right-4 h-[82%] w-[56%] object-contain"
        initial={{ x: 220, y: '-50%', rotate: 14 }}
        animate={{ x: 0, y: '-50%', rotate: -8 }}
        transition={{ type: 'spring', stiffness: 130, damping: 15, delay: 0.15 }}
      />
      <div className="absolute inset-y-0 left-5 flex flex-col justify-end pb-4">
        <motion.span className="mb-2 grid h-8 w-8 place-items-center bg-ink text-white" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 16, delay: 0.3 }}>
          <Check size={18} strokeWidth={2.4} aria-hidden="true" />
        </motion.span>
        <span className="type-title text-2xl">In your bag</span>
        <span className="text-sm">Size {formatSize(line.size, system)}</span>
      </div>
    </div>
  )
}
