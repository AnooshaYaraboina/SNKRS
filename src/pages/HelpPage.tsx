import { NavLink, useParams } from 'react-router'
import { MeasureSteps, SizeTable } from '../components/products/SizeTable.tsx'
import { credits } from '../data/credits.ts'
import { helpTopics } from '../data/help.ts'
import { useCatalog } from '../hooks/useCatalog.ts'
import { useTitle } from '../hooks/useTitle.ts'
import { preferences } from '../store/preferences.ts'
import NotFoundPage from './NotFoundPage.tsx'

const menu = [
  ['contact', 'Contact us'],
  ['shipping', 'Shipping'],
  ['returns', 'Returns'],
  ['sizing', 'Size guide'],
  ['care', 'Shoe care'],
  ['about', 'About SNKRS'],
  ['credits', 'Photo credits'],
  ['privacy', 'Privacy'],
  ['terms', 'Terms'],
]

const special: Record<string, { title: string; intro: string }> = {
  sizing: { title: 'Size guide', intro: 'Two minutes with a pen saves a trip to the post office.' },
  credits: { title: 'Photo credits', intro: 'The source and licence of every photo on this site. We removed backgrounds, levelled and cropped the originals. Unsplash photographers still need to be named here before launch.' },
}

export default function HelpPage() {
  const { topic = '' } = useParams()
  const page = special[topic] ?? helpTopics[topic]
  useTitle(page?.title ?? 'Page not found')
  if (!page) return <NotFoundPage />
  return (
    <div className="shell grid gap-10 pt-8 pb-20 lg:grid-cols-[14rem_1fr] lg:gap-20 lg:pt-12 lg:pb-32">
      <nav aria-label="Help topics" className="no-scrollbar -mx-4 overflow-x-auto px-4 lg:mx-0 lg:px-0">
        <ul className="flex gap-6 lg:sticky lg:top-26 lg:flex-col lg:gap-1">
          {menu.map(([id, label]) => (
            <li key={id}>
              <NavLink to={`/help/${id}`} viewTransition className="block border-b-3 border-transparent py-2 whitespace-nowrap text-graphite hover:text-ink aria-[current=page]:border-ink aria-[current=page]:font-semibold aria-[current=page]:text-ink lg:inline-block">
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="min-w-0 max-w-3xl">
        <h1 className="type-title text-[clamp(2.5rem,6vw,5.5rem)]">{page.title}</h1>
        <p className="mt-4 text-xl text-graphite">{page.intro}</p>
        <div className="mt-12">
          {topic === 'sizing' ? <Sizing /> : topic === 'credits' ? <Credits /> : <Sections topic={topic} />}
        </div>
      </div>
    </div>
  )
}

function Sections({ topic }: { topic: string }) {
  return helpTopics[topic].sections.map((section) => (
    <section key={section.heading} className="grid gap-2 border-t border-line py-7 sm:grid-cols-[12rem_1fr] sm:gap-8">
      <h2 className="type-name text-lg">{section.heading}</h2>
      <p className="max-w-prose">{section.text}</p>
    </section>
  ))
}

function Sizing() {
  return (
    <div className="space-y-14">
      <MeasureSteps />
      <SizeTable highlight={preferences.use().size} />
      <p className="text-graphite">This chart is a general conversion, not any single brand’s. Lasts vary, so check the brand’s official chart when you are between sizes.</p>
    </div>
  )
}

function Credits() {
  const catalog = useCatalog()
  return (
    <ul className="divide-y divide-line border-y border-line">
      {credits.map((credit) => {
        const product = catalog.find((p) => p.slug === credit.slug)
        return (
          <li key={credit.slug} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3">
            <span>{product ? `${product.brand} ${product.name}, ${product.colorway}` : `Editorial: ${credit.slug}`}</span>
            <a href={credit.href} target="_blank" rel="noreferrer" className="link text-sm">
              {credit.by ? `${credit.by}, ` : ''}
              {credit.license}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
