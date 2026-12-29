import { Expand } from 'lucide-react'
import { useRef, useState } from 'react'
import type { Product } from '../../types/index.ts'
import { cx } from '../../utils/format.ts'
import { ZoomViewer } from './ZoomViewer.tsx'

/** Desktop shows every image at once; mobile swipes with visible thumbnails. */
export function Gallery({ product }: { product: Product }) {
  const [zoom, setZoom] = useState<number | null>(null)
  const [current, setCurrent] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const goTo = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: 'smooth' })

  return (
    <div>
      <div
        ref={track}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto lg:grid lg:grid-cols-2 lg:gap-2 lg:overflow-visible"
        onScroll={(e) => setCurrent(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {product.images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setZoom(i)}
            aria-label={`Zoom image ${i + 1} of ${product.images.length}: ${image.alt}`}
            className={cx(
              'group relative w-full shrink-0 cursor-zoom-in snap-center overflow-hidden -outline-offset-4',
              i === 0 ? 'stage aspect-[5/4] sm:aspect-[4/3] lg:col-span-2 lg:aspect-[3/2]' : 'aspect-[5/4] bg-plate sm:aspect-[4/3] lg:aspect-square',
              i === 1 && 'lg:col-span-2 lg:aspect-[16/10]!',
            )}
            style={i === 0 ? ({ '--tone': product.tone, viewTransitionName: 'product-stage' } as React.CSSProperties) : undefined}
          >
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes="(min-width: 1024px) 60vw, 100vw"
              alt={image.alt}
              fetchPriority={i === 0 ? 'high' : undefined}
              loading={i === 0 ? 'eager' : 'lazy'}
              className={cx('absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-103', i === 0 ? 'object-contain p-[6%]' : 'object-cover')}
            />
            <span className="icon-btn absolute! right-2 bottom-2 bg-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
              <Expand size={18} strokeWidth={1.7} />
            </span>
          </button>
        ))}
      </div>
      <div className="flex gap-1.5 px-4 pt-2 lg:hidden">
        {product.images.map((image, i) => (
          <button key={image.src} type="button" onClick={() => goTo(i)} aria-label={`Show image ${i + 1}`} aria-current={i === current} className="h-16 w-16 border-b-3 border-transparent bg-plate transition-colors aria-[current=true]:border-ink">
            <img src={image.kind === 'detail' ? image.src : image.srcSet!.split(' ')[0]} alt="" className={cx('h-full w-full', i === 0 ? 'object-contain p-1' : 'object-cover')} />
          </button>
        ))}
      </div>
      <ZoomViewer product={product} index={zoom} onChange={setZoom} />
    </div>
  )
}
