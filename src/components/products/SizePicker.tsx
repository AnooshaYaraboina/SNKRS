import { useId } from 'react'
import { useSizeSystem } from '../../hooks/useSizeSystem.ts'
import type { Product } from '../../types/index.ts'
import { cx } from '../../utils/format.ts'
import { convertSize, formatSize, sizeSystems } from '../../utils/sizing.ts'

interface Props {
  product: Product
  value: number | null
  onChange: (size: number) => void
  error?: boolean
  onGuide: () => void
}

export function SizePicker({ product, value, onChange, error, onGuide }: Props) {
  const id = useId()
  const [system, setSystem] = useSizeSystem(product.gender)
  const chosen = product.sizes.find((s) => s.size === value)

  return (
    <fieldset aria-describedby={`${id}-note`}>
      <legend className="sr-only">Shoe size</legend>
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="type-name" aria-hidden="true">
          {chosen ? `Size ${formatSize(chosen.size, system)}` : 'Select a size'}
        </span>
        <button type="button" className="link text-sm" onClick={onGuide}>
          Size guide
        </button>
      </div>

      <div className="mb-3 flex border-b border-line text-sm" role="group" aria-label="Size system">
        {sizeSystems.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={s === system}
            onClick={() => setSystem(s)}
            className={cx('-mb-px min-h-11 flex-1 border-b-3 px-1', s === system ? 'border-ink font-semibold' : 'border-transparent text-graphite hover:text-ink')}
          >
            {s}
          </button>
        ))}
      </div>

      <div className={cx('nums grid grid-cols-4 gap-1.5 xs:grid-cols-5', error && 'shake')}>
        {product.sizes.map(({ size, stock }) => (
          <label key={size} className="relative">
            <input
              type="radio"
              name={`${id}-size`}
              className="peer sr-only"
              value={size}
              checked={size === value}
              disabled={stock === 0}
              onChange={() => onChange(size)}
              aria-label={`${formatSize(size, system)}${stock === 0 ? ', sold out' : ''}`}
            />
            <span
              className={cx(
                'grid h-12 place-items-center border text-[0.9375rem] transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2',
                stock === 0
                  ? 'cursor-not-allowed border-line text-graphite [background:linear-gradient(to_top_right,transparent_calc(50%-0.6px),var(--color-ash)_50%,transparent_calc(50%+0.6px))]'
                  : 'cursor-pointer border-ash peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white hover:border-ink',
                error && stock > 0 && 'border-sale',
              )}
            >
              {convertSize(size, system)}
            </span>
          </label>
        ))}
      </div>

      <p id={`${id}-note`} className="mt-3 min-h-6 text-sm" role="status">
        {error && !chosen ? (
          <span className="font-semibold text-sale">Pick a size first, then add it to your bag.</span>
        ) : chosen ? (
          <span className={chosen.stock < 4 ? 'text-sale' : 'text-go'}>
            {chosen.stock < 4 ? `Only ${chosen.stock} left in this size` : 'In stock in this size'}
            <span className="text-graphite"> (sample stock data)</span>
          </span>
        ) : (
          <span className="text-graphite">Crossed-out sizes are sold out in our sample stock.</span>
        )}
      </p>
    </fieldset>
  )
}
