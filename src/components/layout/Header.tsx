import { Heart, Menu, Search, ShoppingBag, UserRound } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { cart, countItems } from '../../store/cart.ts'
import { openPanel } from '../../store/ui.ts'
import { wishlist } from '../../store/wishlist.ts'
import { cx, plural } from '../../utils/format.ts'
import { Link } from '../common/Link.tsx'
import { Wordmark } from '../common/Wordmark.tsx'
import { MegaMenu } from './MegaMenu.tsx'
import { isActive, navItems } from './navigation.ts'

const icon = { size: 21, strokeWidth: 1.6 } as const

export function Header() {
  const { pathname, search } = useLocation()
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const timer = useRef<number>(undefined)
  const bagCount = countItems(cart.use())
  const savedCount = wishlist.use().length

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Small delays stop the menu flickering when the pointer cuts a corner.
  const schedule = (label: string | null, wait: number) => {
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpenMenu(label), wait)
  }
  const close = () => {
    clearTimeout(timer.current)
    setOpenMenu(null)
  }

  const menu = navItems.find((item) => item.label === openMenu)
  const clear = pathname === '/' && !scrolled && !menu

  return (
    <header
      className={cx('sticky top-0 z-40 transition-colors duration-300', clear ? 'bg-transparent' : 'bg-white')}
      onPointerLeave={(e) => e.pointerType === 'mouse' && schedule(null, 180)}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !openMenu) return
        document.getElementById(`nav-${openMenu}`)?.focus()
        close()
      }}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && close()}
    >
      <div className={cx('shell relative z-10 grid h-18 grid-cols-[1fr_auto_1fr] items-center border-b transition-colors duration-300 lg:grid-cols-[auto_1fr_auto]', clear ? 'border-transparent' : 'border-line')}>
        <button type="button" className="icon-btn -ml-3 lg:hidden" aria-label="Open menu" onClick={() => openPanel('menu')}>
          <Menu size={23} strokeWidth={1.6} />
        </button>
        <Link to="/" aria-label="SNKRS home" className="py-2 text-[1.75rem] lg:mr-12 lg:text-[2rem]">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full items-stretch gap-8 xl:gap-10">
            {navItems.map((item) => {
              const current = openMenu ? openMenu === item.label : isActive(item, pathname, search)
              return (
                <li key={item.label} className="flex items-center" onPointerEnter={(e) => e.pointerType === 'mouse' && schedule(item.groups ? item.label : null, openMenu ? 60 : 120)}>
                  <Link
                    id={`nav-${item.label}`}
                    to={item.to}
                    onClick={close}
                    aria-current={isActive(item, pathname, search) ? 'page' : undefined}
                    className={cx('type-name relative flex h-full items-center', item.sale && !clear && 'text-sale')}
                  >
                    {item.label}
                    {current && <motion.span layoutId="nav-bar" className="absolute inset-x-0 bottom-0 h-1 bg-current" transition={{ type: 'spring', stiffness: 480, damping: 40 }} />}
                  </Link>
                  {item.groups && (
                    <button
                      type="button"
                      className="sr-only focus:not-sr-only focus:ml-1"
                      aria-expanded={openMenu === item.label}
                      aria-controls="mega-menu"
                      onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                    >
                      <span className="px-1 text-sm">{openMenu === item.label ? 'Close' : 'Open'} {item.label} menu</span>
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="-mr-3 flex items-center justify-self-end">
          <button type="button" className="icon-btn" aria-label="Search" onClick={() => openPanel('search')}>
            <Search {...icon} />
          </button>
          <Link to="/account" className="icon-btn hidden! sm:inline-grid!" aria-label="Account">
            <UserRound {...icon} />
          </Link>
          <Link to="/saved" className="icon-btn hidden! sm:inline-grid!" aria-label={`Saved pairs, ${plural(savedCount, 'item')}`}>
            <Heart {...icon} />
            <Count value={savedCount} />
          </Link>
          <button type="button" className="icon-btn" aria-label={`Bag, ${plural(bagCount, 'item')}`} onClick={() => openPanel('bag')}>
            <ShoppingBag {...icon} />
            <Count value={bagCount} />
          </button>
        </div>
      </div>
      <AnimatePresence>{menu?.groups && <MegaMenu key="mega" item={menu} onNavigate={close} />}</AnimatePresence>
    </header>
  )
}

function Count({ value }: { value: number }) {
  if (!value) return null
  return (
    <motion.span
      key={value}
      aria-hidden="true"
      className="nums absolute top-0.5 right-0 grid h-[1.125rem] min-w-[1.125rem] place-items-center bg-ink px-1 text-[0.6875rem] leading-none font-bold text-white"
      initial={{ scale: 1.7, y: -6 }}
      animate={{ scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 500, damping: 16 }}
    >
      {value}
    </motion.span>
  )
}
