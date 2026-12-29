import { ArrowRight } from 'lucide-react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useCatalog } from '../../hooks/useCatalog.ts'
import { formatPrice } from '../../utils/format.ts'
import { Link } from '../common/Link.tsx'

const cast = [
  { slug: 'aj1-high-yellow', tilt: -14 },
  { slug: 'chuck70-split', tilt: -10 },
  { slug: 'superrep-volt', tilt: -16 },
  { slug: 'rsx3-peach', tilt: -14 },
]
const ease = [0.2, 0.8, 0.2, 1] as const

export function Hero() {
  const catalog = useCatalog()
  const [index, setIndex] = useState(0)
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { slug, tilt } = cast[index]
  const product = catalog.find((p) => p.slug === slug)!

  // The shoe leans towards the pointer and lags slightly behind the scroll.
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(useTransform(px, [-0.5, 0.5], [-22, 22]), { stiffness: 90, damping: 18 })
  const lean = useSpring(useTransform(py, [-0.5, 0.5], [-14, 14]), { stiffness: 90, damping: 18 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], [0, 130])

  useEffect(() => {
    // Fetch the other shoes once the first is on screen, so switching is instant.
    const timer = setTimeout(() => cast.forEach(({ slug: s }) => (new Image().src = `/images/products/${s}/cut-1400.webp`)), 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.section
      ref={ref}
      aria-label="Featured sneakers"
      className="relative -mt-18 flex min-h-[min(100svh-2.25rem,60rem)] flex-col overflow-hidden pt-18 max-lg:min-h-[max(calc(100svh-2.25rem),44rem)]"
      initial={false}
      animate={{ backgroundColor: product.tone }}
      transition={{ duration: 0.7, ease }}
      onPointerMove={(e) => {
        if (still || e.pointerType !== 'mouse') return
        px.set(e.clientX / window.innerWidth - 0.5)
        py.set(e.clientY / window.innerHeight - 0.5)
      }}
    >
      <h1 aria-label="Wear them out" className="type-campaign relative px-[clamp(0.75rem,2.2vw,2.5rem)] pt-6 text-[min(23.2vw,15svh)] lg:pt-[2.5vh] lg:text-[min(12.1vw,27vh)]">
        {[['Wear', 'them'], ['out']].map((words, line) => (
          <span key={line} aria-hidden="true" className="block">
            {words.map((word, w) => (
              <span key={word} className="inline-block overflow-hidden pr-[0.07em] pb-[0.03em] not-first:lg:ml-[0.13em] max-lg:block">
                <motion.span className="inline-block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1 + (line * 2 + w) * 0.09, ease }}>
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        ))}
      </h1>

      <motion.div className="pointer-events-none absolute top-[32.5%] right-[-9%] z-10 h-[32%] w-[108%] sm:top-[43%] sm:right-[2%] sm:h-[37%] sm:w-[84%] lg:top-[19%] lg:right-[1%] lg:h-[67%] lg:w-[66%]" style={{ y: still ? 0 : drift }}>
        <motion.div className="h-full w-full" style={{ x, y: lean }}>
          <AnimatePresence initial mode="popLayout">
            <motion.img
              key={slug}
              src={`/images/products/${slug}/cut-1400.webp`}
              alt={product.images[0].alt}
              fetchPriority="high"
              className="h-full w-full object-contain"
              initial={{ x: '55%', rotate: tilt + 22, opacity: 0 }}
              animate={{ x: 0, rotate: tilt, opacity: 1 }}
              exit={{ x: '-45%', rotate: tilt - 16, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 90, damping: 17 }}
            />
          </AnimatePresence>
        </motion.div>
      </motion.div>

      <div className="shell relative z-20 mt-auto flex flex-col gap-6 pb-6 lg:flex-row lg:items-end lg:justify-between lg:pb-10">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55, ease }}>
          <p className="max-w-[21rem] text-lg leading-snug font-medium">Sneakers for pavements, courts and late trains. Not for shelves.</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to="/shop" className="btn btn-ink px-9">
              Shop now <ArrowRight size={18} className="nudge" aria-hidden="true" />
            </Link>
            <Link to={`/product/${slug}`} className="link font-medium">
              {product.name}, {formatPrice(product.price)}
            </Link>
          </div>
        </motion.div>

        <div className="flex gap-1.5" role="group" aria-label="Choose the featured shoe">
          {cast.map((item, i) => {
            const shoe = catalog.find((p) => p.slug === item.slug)!
            return (
              <button
                key={item.slug}
                type="button"
                aria-pressed={i === index}
                aria-label={`${shoe.brand} ${shoe.name}`}
                onClick={() => setIndex(i)}
                className="relative h-14 flex-1 border-b-4 border-ink/20 pb-1.5 transition-colors hover:border-ink/50 aria-pressed:border-ink lg:h-20 lg:w-28 lg:flex-none"
              >
                <img src={`/images/products/${item.slug}/cut-640.webp`} alt="" className="h-full w-full object-contain" />
              </button>
            )
          })}
        </div>
      </div>
    </motion.section>
  )
}
