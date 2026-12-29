import type { Product } from '../../types/index.ts'
import { Link } from '../common/Link.tsx'
import { Overlay, PanelHeader } from '../common/Overlay.tsx'
import { MeasureSteps, SizeTable } from './SizeTable.tsx'

export function SizeGuide({ open, onClose, product, size }: { open: boolean; onClose: () => void; product: Product; size: number | null }) {
  return (
    <Overlay open={open} onClose={onClose} label="Size guide" className="sm:max-w-[36rem]">
      <PanelHeader title="Size guide" onClose={onClose} />
      <div className="space-y-10 p-5 sm:p-8">
        <MeasureSteps />
        <SizeTable highlight={size} />
        <p className="text-sm text-graphite">
          This is a general chart, not {product.brand}’s own. Lasts differ between brands and styles, so check the brand’s official chart if you are between sizes. Still unsure?{' '}
          <Link to="/help/contact" className="link text-ink">
            Ask us about fit
          </Link>
          .
        </p>
      </div>
    </Overlay>
  )
}
