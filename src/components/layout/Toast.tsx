import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { restoreLine } from '../../store/cart.ts'
import { hideToast, ui } from '../../store/ui.ts'

export function Toast() {
  const { toast } = ui.use()
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(hideToast, toast.undo ? 6000 : 2600)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-24 z-60 flex justify-center lg:bottom-8">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="pointer-events-auto flex items-center gap-5 bg-ink px-5 py-3.5 text-white"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {toast.text}
            {toast.undo && (
              <button
                type="button"
                className="link font-semibold"
                onClick={() => {
                  restoreLine(toast.undo!)
                  hideToast()
                }}
              >
                Undo
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
