import { useState } from 'react'
import { useNavigate } from 'react-router'
import { buy } from '../../store/actions.ts'
import { savedSize } from '../../store/preferences.ts'
import { closeQuickView, ui } from '../../store/ui.ts'
import type { Product } from '../../types/index.ts'
import { Link } from '../common/Link.tsx'
import { Overlay, PanelHeader } from '../common/Overlay.tsx'
import { Price } from '../common/Price.tsx'
import { SizePicker } from './SizePicker.tsx'

export function QuickView() {
  const product = ui.use().quickView
  return (
    <Overlay open={product !== null} onClose={closeQuickView} label="Quick view" side="center" className="sm:max-w-5xl">
      {product && <Body product={product} />}
    </Overlay>
  )
}

function Body({ product }: { product: Product }) {
  const [size, setSize] = useState<number | null>(() => savedSize(product))
  const [error, setError] = useState(false)
  const navigate = useNavigate()
  const [cut] = product.images
  return (
    <>
      <PanelHeader title="Quick view" onClose={closeQuickView} />
      <div className="grid md:grid-cols-2">
        <div className="stage relative h-52 md:h-auto" style={{ '--tone': product.tone } as React.CSSProperties}>
          <img src={cut.src} srcSet={cut.srcSet} sizes="(min-width: 768px) 32rem, 100vw" alt={cut.alt} className="absolute inset-0 h-full w-full object-contain p-[7%]" />
        </div>
        <div className="p-5 sm:p-8">
          <p className="text-graphite">{product.brand}</p>
          <h3 className="type-title text-3xl">{product.name}</h3>
          <p className="mt-2 mb-6 flex justify-between gap-4">
            <span className="text-graphite">{product.colorway}</span>
            <Price price={product.price} compareAt={product.compareAt} className="type-name" />
          </p>
          <SizePicker
            product={product}
            value={size}
            error={error}
            onChange={(next) => {
              setSize(next)
              setError(false)
            }}
            onGuide={() => {
              closeQuickView()
              navigate(`/product/${product.slug}?guide=sizes`)
            }}
          />
          <button type="button" className="btn btn-ink mt-4 w-full" onClick={() => (size === null ? setError(true) : buy(product, size))}>
            Add to bag
          </button>
          <Link to={`/product/${product.slug}`} onClick={closeQuickView} className="link mt-5 inline-block text-sm">
            See all photos and details
          </Link>
        </div>
      </div>
    </>
  )
}
