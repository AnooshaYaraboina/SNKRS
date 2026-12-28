import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { freeShippingFrom } from '../../utils/shipping.ts'
import { Link } from '../common/Link.tsx'

const messages = [
  { text: `Free standard shipping from $${freeShippingFrom}`, to: '/help/shipping' },
  { text: 'New in: GEL-Kayano 14 and Speedcat OG', to: '/shop?collection=new' },
  { text: 'Limited editions, while the sizes last', to: '/shop?collection=limited' },
]

export function AnnouncementBar() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const still = useReducedMotion()

  useEffect(() => {
    if (paused || still) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % messages.length), 5000)
    return () => clearInterval(timer)
  }, [paused, still])

  const message = messages[index]
  return (
    <section
      aria-label="Announcements"
      className="relative h-9 overflow-hidden bg-ink text-sm text-white"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.div key={index} className="absolute inset-0 grid place-items-center px-4" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}>
          <Link to={message.to} className="max-w-full truncate hover:underline">
            {message.text}
          </Link>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
