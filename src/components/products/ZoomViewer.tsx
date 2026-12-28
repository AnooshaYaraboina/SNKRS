import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Product } from '../../types/index.ts'
import { cx } from '../../utils/format.ts'
import { Overlay } from '../common/Overlay.tsx'

export function ZoomViewer({ product, index, onChange }: { product: Product; index: number | null; onChange: (index: number | null) => void }) {
  return (
    <Overlay open={index !== null} onClose={() => onChange(null)} label="Image viewer" side="top" className="h-dvh">
      {index !== null && <Viewer product={product} index={index} onChange={onChange} />}
    </Overlay>
  )
}

function Viewer({ product, index, onChange }: { product: Product; index: number; onChange: (index: number | null) => void }) {
  const { images } = product
  const [close, setClose] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')
  const image = images[index]

  useEffect(() => {
    const step = (by: number) => {
      setClose(false)
      onChange((index + by + images.length) % images.length)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [images.length, index, onChange])

  const move = (by: number) => {
    setClose(false)
    onChange((index + by + images.length) % images.length)
  }

  return (
    <div className="stage flex h-full flex-col" style={{ '--tone': image.kind === 'cut' ? product.tone : 'var(--color-white)' } as React.CSSProperties}>
      <div className="flex items-center justify-between px-3 py-2">
        <p className="nums pl-2 text-sm">
          {index + 1} of {images.length}
        </p>
        <button type="button" data-autofocus className="icon-btn" aria-label="Close image viewer" onClick={() => onChange(null)}>
          <X size={24} strokeWidth={1.6} />
        </button>
      </div>
      <button
        type="button"
        aria-pressed={close}
        aria-label={close ? 'Zoom out' : 'Zoom in'}
        className={cx('relative min-h-0 flex-1 touch-none overflow-hidden -outline-offset-4', close ? 'cursor-zoom-out' : 'cursor-zoom-in')}
        onClick={() => setClose(!close)}
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect()
          setOrigin(`${((e.clientX - box.left) / box.width) * 100}% ${((e.clientY - box.top) / box.height) * 100}%`)
        }}
      >
        <img src={image.src} alt={image.alt} className="h-full w-full object-contain p-[2%] transition-transform duration-300 ease-out" style={{ transform: close ? 'scale(2.4)' : 'none', transformOrigin: origin }} />
      </button>
      <div className="flex items-center justify-center gap-2 p-3">
        <button type="button" className="icon-btn" aria-label="Previous image" onClick={() => move(-1)}>
          <ArrowLeft size={22} strokeWidth={1.6} />
        </button>
        <span className="text-sm">{close ? 'Move to look around' : 'Select the image to zoom'}</span>
        <button type="button" className="icon-btn" aria-label="Next image" onClick={() => move(1)}>
          <ArrowRight size={22} strokeWidth={1.6} />
        </button>
      </div>
    </div>
  )
}
