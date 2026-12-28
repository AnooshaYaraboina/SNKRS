import { Check } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { cx } from '../../utils/format.ts'

interface Props {
  number: number
  title: string
  state: 'done' | 'current' | 'later'
  summary?: string
  onEdit: () => void
  children: ReactNode
}

/** Finished steps fold into a one-line summary that can be edited. */
export function Step({ number, title, state, summary, onEdit, children }: Props) {
  return (
    <section aria-labelledby={`step-${number}`} className={cx('border-t-3 py-6', state === 'current' ? 'border-ink' : 'border-line')}>
      <div className="flex items-start gap-4">
        <span className={cx('nums type-name mt-0.5 w-6 shrink-0 text-lg', state === 'later' && 'text-graphite')} aria-hidden="true">
          {state === 'done' ? <Check size={22} strokeWidth={2.2} /> : number}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id={`step-${number}`} tabIndex={-1} className={cx('type-name text-xl outline-none', state === 'later' && 'text-graphite')}>
              {title}
            </h2>
            {state === 'done' && (
              <button type="button" className="link text-sm" onClick={onEdit} aria-label={`Edit ${title.toLowerCase()}`}>
                Edit
              </button>
            )}
          </div>
          {state === 'done' && <p className="mt-1 break-words text-graphite">{summary}</p>}
          {state === 'current' && (
            <motion.div className="pt-5" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}>
              {children}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
