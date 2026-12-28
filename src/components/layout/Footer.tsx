import { Link } from '../common/Link.tsx'
import { Wordmark } from '../common/Wordmark.tsx'
import { Newsletter } from './Newsletter.tsx'

const columns = [
  {
    title: 'Shop',
    links: [
      ['Men', '/shop?gender=men'],
      ['Women', '/shop?gender=women'],
      ['New arrivals', '/shop?collection=new'],
      ['Collections', '/collections'],
      ['Sale', '/shop?sale=1'],
    ],
  },
  {
    title: 'Help',
    links: [
      ['Contact us', '/help/contact'],
      ['Shipping', '/help/shipping'],
      ['Returns', '/help/returns'],
      ['Size guide', '/help/sizing'],
      ['Your account', '/account'],
    ],
  },
  {
    title: 'About',
    links: [
      ['About SNKRS', '/help/about'],
      ['Looking after your pair', '/help/care'],
      ['Photo credits', '/help/credits'],
    ],
  },
]

const social = [
  ['Instagram', 'https://www.instagram.com/'],
  ['TikTok', 'https://www.tiktok.com/'],
  ['YouTube', 'https://www.youtube.com/'],
]

export function Footer() {
  return (
    <footer className="overflow-hidden bg-night text-white">
      <div className="shell pt-16 lg:pt-28">
        <Newsletter />
        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/20 pt-10 lg:mt-24 lg:grid-cols-4">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="mb-3 text-sm text-ash">{column.title}</h2>
              <ul>
                {column.links.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} className="link-quiet my-1.5 inline-block">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2 className="mb-3 text-sm text-ash">Follow</h2>
            <ul>
              {social.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" className="link-quiet my-1.5 inline-block">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-4 text-sm text-ash md:flex-row">
          <p className="max-w-2xl">
            SNKRS is a storefront prototype. Prices, stock and reviews are sample data, and it is not affiliated with the brands shown. Trademarks belong to their owners.
          </p>
          <ul className="flex shrink-0 gap-6">
            <li>
              <Link to="/help/privacy" className="link-quiet">Privacy</Link>
            </li>
            <li>
              <Link to="/help/terms" className="link-quiet">Terms</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-10 flex justify-center text-[23.9vw]" aria-hidden="true">
        <Wordmark className="translate-y-[0.02em]" />
      </div>
    </footer>
  )
}
