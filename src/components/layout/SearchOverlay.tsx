import { ArrowRight, Search, X } from 'lucide-react'
import { Suspense, useDeferredValue, useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { useCatalog } from '../../hooks/useCatalog.ts'
import { recentSearches, rememberSearch } from '../../store/preferences.ts'
import { closePanel, ui } from '../../store/ui.ts'
import { searchProducts, sortProducts } from '../../utils/filters.ts'
import { plural } from '../../utils/format.ts'
import { Link } from '../common/Link.tsx'
import { Overlay } from '../common/Overlay.tsx'
import { Price } from '../common/Price.tsx'

const suggestions = ['Samba', 'Red', 'High', 'New Balance', 'Running', 'White leather', 'Chuck 70']

export function SearchOverlay() {
  return (
    <Overlay open={ui.use().panel === 'search'} onClose={closePanel} label="Search" side="top">
      <Suspense fallback={<div className="h-72" />}>
        <SearchBody />
      </Suspense>
    </Overlay>
  )
}

function SearchBody() {
  const [query, setQuery] = useState('')
  const term = useDeferredValue(query).trim()
  const catalog = useCatalog()
  const recent = recentSearches.use()
  const navigate = useNavigate()
  const results = useMemo(() => (term ? sortProducts(searchProducts(catalog, term), 'popular') : []), [catalog, term])
  const popular = useMemo(() => sortProducts(catalog, 'popular'), [catalog])
  const shown = (results.length ? results : popular).slice(0, 5)

  const submit = (value: string) => {
    if (!value.trim()) return
    rememberSearch(value)
    closePanel()
    navigate(`/shop?q=${encodeURIComponent(value.trim())}`, { viewTransition: true })
  }

  return (
    <div className="shell pt-4 pb-10 sm:pt-6">
      <form
        role="search"
        className="flex items-center gap-3 border-b-3 border-ink"
        onSubmit={(e) => {
          e.preventDefault()
          submit(query)
        }}
      >
        <Search size={26} strokeWidth={1.6} className="shrink-0" aria-hidden="true" />
        <input
          data-autofocus
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search sneakers"
          placeholder="Search sneakers"
          autoComplete="off"
          enterKeyHint="search"
          className="type-title h-18 min-w-0 flex-1 bg-transparent text-2xl outline-none placeholder:text-graphite sm:h-22 sm:text-4xl [&::-webkit-search-cancel-button]:hidden"
        />
        <button type="button" className="icon-btn -mr-2" aria-label="Close search" onClick={closePanel}>
          <X size={26} strokeWidth={1.6} />
        </button>
      </form>

      <div className="mt-8 grid gap-10 lg:grid-cols-[15rem_1fr]">
        <div className="grid grid-cols-2 content-start gap-8 lg:grid-cols-1">
          {recent.length > 0 && (
            <div>
              <div className="mb-2 flex items-baseline justify-between gap-2">
                <h2 className="text-sm text-graphite">Recent</h2>
                <button type="button" className="link text-sm" onClick={() => recentSearches.set(() => [])}>
                  Clear
                </button>
              </div>
              <Terms terms={recent} onPick={setQuery} />
            </div>
          )}
          <div>
            <h2 className="mb-2 text-sm text-graphite">Try</h2>
            <Terms terms={suggestions} onPick={setQuery} />
          </div>
        </div>

        <div>
          <div className="mb-4 flex min-h-7 items-baseline justify-between gap-4">
            <p role="status" className="type-name">
              {!term ? 'Popular right now' : results.length ? `${plural(results.length, 'match', 'matches')} for “${term}”` : `Nothing matches “${term}”. These are popular instead.`}
            </p>
            {results.length > 0 && (
              <button type="button" className="link flex shrink-0 items-center gap-1.5" onClick={() => submit(query)}>
                See all <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
          </div>
          <ul className="grid gap-x-4 sm:grid-cols-3 sm:gap-y-8 lg:grid-cols-5">
            {shown.map((product) => (
              <li key={product.slug} className="max-sm:border-b max-sm:border-line">
                <Link
                  to={`/product/${product.slug}`}
                  onClick={() => {
                    if (term) rememberSearch(term)
                    closePanel()
                  }}
                  className="group flex items-center gap-4 py-2 sm:block sm:py-0"
                >
                  <span className="block aspect-square w-20 shrink-0 overflow-hidden bg-plate p-2 sm:w-full sm:p-4">
                    <img src={`/images/products/${product.slug}/cut-640.webp`} alt="" className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-106" />
                  </span>
                  <span className="block sm:mt-3">
                    <span className="block text-sm text-graphite">{product.brand}</span>
                    <span className="type-name block">{product.name}</span>
                    <Price price={product.price} compareAt={product.compareAt} className="text-sm" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function Terms({ terms, onPick }: { terms: string[]; onPick: (term: string) => void }) {
  return (
    <ul>
      {terms.map((term) => (
        <li key={term}>
          <button type="button" className="link-quiet my-1.5" onClick={() => onPick(term)}>
            {term}
          </button>
        </li>
      ))}
    </ul>
  )
}
