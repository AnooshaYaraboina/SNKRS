import { X } from 'lucide-react'
import { AnimatePresence, motion, type Variants } from 'motion/react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useDialog } from '../../hooks/useDialog.ts'
import { cx } from '../../utils/format.ts'

type Side = 'right' | 'left' | 'top' | 'bottom' | 'center'

const ease = [0.2, 0.8, 0.2, 1] as const
const travel: Record<Side, Variants> = {
  right: { off: { x: '100%' }, on: { x: 0 } },
  left: { off: { x: '-100%' }, on: { x: 0 } },
  top: { off: { y: '-100%' }, on: { y: 0 } },
  bottom: { off: { y: '100%' }, on: { y: 0 } },
  center: { off: { opacity: 0, y: 24 }, on: { opacity: 1, y: 0 } },
}
const place: Record<Side, string> = {
  right: 'right-0 inset-y-0 w-full max-w-[28rem]',
  left: 'left-0 inset-y-0 w-full max-w-[24rem]',
  top: 'top-0 inset-x-0 max-h-dvh',
  bottom: 'bottom-0 inset-x-0 max-h-[88dvh]',
  center: 'inset-x-0 bottom-0 max-h-[92dvh] sm:inset-0 sm:m-auto sm:h-fit sm:max-h-[90dvh] sm:w-[calc(100%-3rem)]',
}

interface Props {
  open: boolean
  onClose: () => void
  label: string
  side?: Side
  className?: string
  children: ReactNode
}

export function Overlay({ open, ...rest }: Props) {
  // Portalled so sticky parents cannot trap it beneath the header.
  return createPortal(<AnimatePresence>{open && <Panel key="panel" {...rest} />}</AnimatePresence>, document.body)
}

function Panel({ onClose, label, side = 'right', className, children }: Omit<Props, 'open'>) {
  const ref = useDialog<HTMLDivElement>(onClose)
  return (
    <div className="fixed inset-0 z-50">
      <motion.div
        className="absolute inset-0 bg-ink/55"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
      />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={cx('absolute flex flex-col overflow-y-auto overscroll-contain bg-white text-ink outline-none', place[side], className)}
        variants={travel[side]}
        initial="off"
        animate="on"
        exit="off"
        transition={{ duration: 0.42, ease }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export function PanelHeader({ title, onClose, children }: { title: string; onClose: () => void; children?: ReactNode }) {
  return (
    <header className="sticky top-0 z-10 flex min-h-16 shrink-0 items-center justify-between gap-4 border-b border-line bg-white pr-3 pl-5">
      <h2 className="type-name text-lg">{title}</h2>
      <div className="flex items-center gap-2">
        {children}
        <button type="button" className="icon-btn" onClick={onClose} aria-label={`Close ${title.toLowerCase()}`}>
          <X size={22} strokeWidth={1.6} />
        </button>
      </div>
    </header>
  )
}
