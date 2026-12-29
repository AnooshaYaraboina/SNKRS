import { MotionConfig } from 'motion/react'
import { Suspense, useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { closePanel, closeQuickView } from '../../store/ui.ts'
import { CartDrawer } from '../cart/CartDrawer.tsx'
import { PageSkeleton } from '../common/Skeletons.tsx'
import { QuickView } from '../products/QuickView.tsx'
import { AnnouncementBar } from './AnnouncementBar.tsx'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'
import { MobileMenu } from './MobileMenu.tsx'
import { SearchOverlay } from './SearchOverlay.tsx'
import { Toast } from './Toast.tsx'

export function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    closePanel()
    closeQuickView()
  }, [pathname])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="btn btn-ink fixed! top-2 left-2 z-70 -translate-y-20 focus:translate-y-0">
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main" tabIndex={-1} className="min-h-[70vh] outline-none">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <MobileMenu />
      <SearchOverlay />
      <CartDrawer />
      <QuickView />
      <Toast />
      {/* Filtering and opening the size guide should not jump the page. */}
      <ScrollRestoration getKey={(location) => (location.pathname === '/shop' ? `${location.pathname}${location.search}` : location.key)} />
    </MotionConfig>
  )
}
