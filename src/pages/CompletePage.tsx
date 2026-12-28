import { motion } from 'motion/react'
import { Link } from '../components/common/Link.tsx'
import { useTitle } from '../hooks/useTitle.ts'
import { demoOrders } from '../store/preferences.ts'
import NotFoundPage from './NotFoundPage.tsx'

export default function CompletePage() {
  useTitle('Demo complete')
  const order = demoOrders.use()[0]
  if (!order) return <NotFoundPage />
  const [first] = order.items
  return (
    <div className="stage grid min-h-[80vh] items-center overflow-hidden lg:grid-cols-2" style={{ '--tone': first.tone } as React.CSSProperties}>
      <div className="px-[clamp(1rem,3vw,3rem)] py-12">
        <h1 className="type-campaign text-[clamp(3.2rem,8.6vw,9rem)]">
          Demo
          <br />
          done
        </h1>
        <p className="mt-6 max-w-md text-lg font-medium">
          That is the whole journey. This was a prototype order: nothing was charged, sent or shipped.
        </p>
        <p className="mt-2">
          Reference <span className="nums font-semibold">{order.reference}</span>, saved on this device only.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/shop" className="btn btn-ink">
            Back to the shop
          </Link>
          <Link to="/account" className="btn btn-line">
            See demo orders
          </Link>
        </div>
      </div>
      <motion.img src={first.image.replace('640', '1400')} alt={first.name} className="mx-auto w-[92%] object-contain pb-10" initial={{ x: 160, opacity: 0, rotate: 8 }} animate={{ x: 0, opacity: 1, rotate: -12 }} transition={{ type: 'spring', stiffness: 80, damping: 16, delay: 0.15 }} />
    </div>
  )
}
