import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { cx } from '../../utils/format.ts'

/** An editorial photo that drifts slightly inside its frame. */
export function Parallax({ name, alt, className, sizes, position = 'center' }: { name: string; alt: string; className?: string; sizes: string; position?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const base = `/images/editorial/${name}`
  return (
    <div ref={ref} className={cx('overflow-hidden bg-plate', className)}>
      <motion.img
        src={`${base}-1800.webp`}
        srcSet={`${base}-900.webp 900w, ${base}-1800.webp 1800w`}
        sizes={sizes}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
        style={{ y: still ? 0 : y, scale: 1.13, objectPosition: position }}
      />
    </div>
  )
}
