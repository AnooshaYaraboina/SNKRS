import { useEffect, useRef } from 'react'

const focusable = 'a[href], button:not(:disabled), input:not(:disabled), select, textarea, [tabindex]:not([tabindex="-1"])'
let locks = 0

/** Focus trap, Escape to close, scroll lock and focus return for modal panels. */
export function useDialog<T extends HTMLElement>(onClose: () => void) {
  const ref = useRef<T>(null)
  const close = useRef(onClose)
  useEffect(() => {
    close.current = onClose
  })

  useEffect(() => {
    const node = ref.current
    const opener = document.activeElement as HTMLElement | null
    if (!node) return
    if (!node.contains(opener)) (node.querySelector<HTMLElement>('[data-autofocus]') ?? node).focus({ preventScroll: true })
    locks++
    document.documentElement.style.overflow = 'hidden'

    const onKey = (event: KeyboardEvent) => {
      // Only the topmost dialog responds.
      const dialogs = document.querySelectorAll('[aria-modal="true"]')
      if (dialogs[dialogs.length - 1] !== node) return
      if (event.key === 'Escape') {
        event.stopPropagation()
        close.current()
      }
      if (event.key !== 'Tab') return
      const items = [...node.querySelectorAll<HTMLElement>(focusable)].filter((el) => el.offsetParent !== null)
      if (!items.length) return event.preventDefault()
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || active === node)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !node.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      if (--locks === 0) document.documentElement.style.overflow = ''
      opener?.focus?.({ preventScroll: true })
    }
  }, [])

  return ref
}
