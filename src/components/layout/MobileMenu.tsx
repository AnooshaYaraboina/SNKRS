import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { closePanel, ui } from '../../store/ui.ts'
import { cx } from '../../utils/format.ts'
import { Link } from '../common/Link.tsx'
import { Overlay, PanelHeader } from '../common/Overlay.tsx'
import { navItems } from './navigation.ts'

export function MobileMenu() {
  return (
    <Overlay open={ui.use().panel === 'menu'} onClose={closePanel} label="Menu" side="left">
      <PanelHeader title="Menu" onClose={closePanel} />
      <MenuBody />
    </Overlay>
  )
}

function MenuBody() {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <nav aria-label="Mobile" className="flex flex-1 flex-col px-5 pt-3 pb-8">
      <ul>
        {navItems.map((item, i) => (
          <motion.li key={item.label} className="border-b border-line" initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.04, duration: 0.4 }}>
            <div className="flex items-center justify-between">
              <Link to={item.to} onClick={closePanel} className={cx('type-title flex-1 py-4 text-[1.75rem]', item.sale && 'text-sale')}>
                {item.label}
              </Link>
              {item.groups && (
                <button type="button" className="icon-btn -mr-2" aria-expanded={open === item.label} aria-label={`${item.label} categories`} onClick={() => setOpen(open === item.label ? null : item.label)}>
                  <ChevronDown size={22} strokeWidth={1.6} className={cx('transition-transform duration-300', open === item.label && 'rotate-180')} />
                </button>
              )}
            </div>
            <AnimatePresence initial={false}>
              {open === item.label && item.groups && (
                <motion.div className="overflow-hidden" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-5 pb-6">
                    {item.groups.map((group) => (
                      <div key={group.title}>
                        <h3 className="mb-1 text-sm text-graphite">{group.title}</h3>
                        <ul>
                          {group.links.map((link) => (
                            <li key={link.to}>
                              <Link to={link.to} onClick={closePanel} className="block py-2">
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        ))}
      </ul>
      <ul className="mt-auto grid grid-cols-2 pt-8">
        {[
          ['Account', '/account'],
          ['Saved pairs', '/saved'],
          ['Size guide', '/help/sizing'],
          ['Help', '/help/contact'],
        ].map(([label, to]) => (
          <li key={to}>
            <Link to={to} onClick={closePanel} className="block py-2.5">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
