import { useState } from 'react'
import { allSizes, cmToInches, convertSize } from '../../utils/sizing.ts'

export function SizeTable({ highlight }: { highlight?: number | null }) {
  const [unit, setUnit] = useState<'cm' | 'in'>('cm')
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="type-name">General conversion</h2>
        <button type="button" className="link text-sm" onClick={() => setUnit(unit === 'cm' ? 'in' : 'cm')}>
          Show foot length in {unit === 'cm' ? 'inches' : 'centimetres'}
        </button>
      </div>
      <table className="nums w-full text-sm">
        <thead>
          <tr className="border-b-2 border-ink text-left">
            {['US men', 'US women', 'UK', 'EU', unit === 'cm' ? 'Foot, cm' : 'Foot, in'].map((head) => (
              <th key={head} scope="col" className="py-2 pr-2 font-semibold">
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {allSizes.map((size) => (
            <tr key={size} className={size === highlight ? 'bg-ink text-white' : 'border-b border-line'}>
              <th scope="row" className="py-2 pl-1 text-left font-semibold">
                {size}
              </th>
              <td>{convertSize(size, 'US W')}</td>
              <td>{convertSize(size, 'UK')}</td>
              <td>{convertSize(size, 'EU')}</td>
              <td>{unit === 'cm' ? convertSize(size, 'CM') : cmToInches(convertSize(size, 'CM'))}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function MeasureSteps() {
  return (
    <div className="grid gap-6 sm:grid-cols-[9rem_1fr]">
      <svg viewBox="0 0 120 190" className="h-44 w-full" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M10 12h72M10 178h72" />
        <path d="M46 178c-17 0-25-12-24-29 1-16 5-27 3-45-2-22-10-34-6-55 4-20 17-31 31-31 17 0 27 13 27 36 0 24-10 40-10 62 0 16 4 24 3 38-1 16-9 24-24 24Z" />
        <path d="M100 14v162M95 20l5-7 5 7M95 170l5 7 5-7" />
      </svg>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Stand on paper with your heel against a wall, in the socks you plan to wear.</li>
        <li>Mark the tip of your longest toe.</li>
        <li>Measure from the wall to the mark. Do both feet and use the longer one.</li>
        <li>Find that length in the last column. Between two rows, start with the larger.</li>
      </ol>
    </div>
  )
}
