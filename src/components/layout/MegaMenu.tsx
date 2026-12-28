import { AnimatePresence, motion } from 'motion/react'
import { Link } from '../common/Link.tsx'
import type { NavItem } from './navigation.ts'

const ease = [0.2, 0.8, 0.2, 1] as const

export function MegaMenu({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const { groups = [], feature } = item
  return (
    <motion.div
      id="mega-menu"
      className="absolute inset-x-0 top-full hidden overflow-hidden bg-white shadow-[0_100vh_0_100vh_rgb(14_15_17/0.45)] lg:block"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 -100vh 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.38, ease }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={item.label} className="shell grid grid-cols-[1fr_minmax(24rem,36%)] gap-10 bg-white py-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <div className="grid grid-cols-3 gap-8">
            {groups.map((group, g) => (
              <motion.div key={group.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.05 * g, ease }}>
                <h2 className="mb-4 text-sm text-graphite">{group.title}</h2>
                <ul className={g === 0 ? 'space-y-2.5' : 'space-y-2'}>
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} onClick={onNavigate} className={g === 0 ? 'link-quiet type-title text-2xl leading-tight' : 'link-quiet'}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          {feature && (
            <Link to={`/product/${feature.slug}`} onClick={onNavigate} className="group relative block aspect-[16/10] overflow-hidden bg-plate">
              <img
                src={`/images/products/${feature.slug}/photo-1400.webp`}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="type-name absolute bottom-0 left-0 bg-white px-3 pt-2 pb-1">{feature.line}</span>
            </Link>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
