export interface MenuGroup {
  title: string
  links: { label: string; to: string }[]
}
export interface NavItem {
  label: string
  to: string
  sale?: boolean
  /** Items with groups open the mega menu. */
  groups?: MenuGroup[]
  feature?: { slug: string; line: string }
}

const byActivity = (gender: string) => ['Running', 'Lifestyle', 'Basketball', 'Training', 'Skate'].map((c) => ({ label: c, to: `/shop?gender=${gender}&category=${c}` }))
const brands = ['Nike', 'Jordan', 'adidas', 'New Balance', 'ASICS', 'PUMA', 'Converse', 'Vans']
const byBrand = (gender: string, list = brands) =>
  list.map((b) => ({ label: b, to: `/shop?gender=${gender}&brand=${encodeURIComponent(b)}` }))
const edits = (gender: string) => [
  { label: 'New arrivals', to: `/shop?gender=${gender}&collection=new` },
  { label: 'Best sellers', to: `/shop?gender=${gender}&collection=best-sellers` },
  { label: 'Limited editions', to: `/shop?gender=${gender}&collection=limited` },
  { label: 'On sale', to: `/shop?gender=${gender}&sale=1` },
]

export const navItems: NavItem[] = [
  {
    label: 'Men',
    to: '/shop?gender=men',
    groups: [
      { title: 'Edits', links: edits('men') },
      { title: 'Made for', links: byActivity('men') },
      { title: 'Brands', links: byBrand('men') },
    ],
    feature: { slug: 'aj1-high-yellow', line: 'Yellow, and not shy about it' },
  },
  {
    label: 'Women',
    to: '/shop?gender=women',
    groups: [
      { title: 'Edits', links: edits('women') },
      { title: 'Made for', links: byActivity('women') },
      { title: 'Brands', links: byBrand('women', [...brands, 'Reebok']) },
    ],
    feature: { slug: 'af1-shadow', line: 'Two of everything, in pastel' },
  },
  { label: 'New arrivals', to: '/shop?collection=new' },
  {
    label: 'Collections',
    to: '/collections',
    groups: [
      {
        title: 'Collections',
        links: [
          { label: 'Trending', to: '/shop?collection=trending' },
          { label: 'New arrivals', to: '/shop?collection=new' },
          { label: 'Best sellers', to: '/shop?collection=best-sellers' },
          { label: 'Limited editions', to: '/shop?collection=limited' },
          { label: 'Everyday essentials', to: '/shop?collection=everyday' },
        ],
      },
      {
        title: 'By price',
        links: [
          { label: 'Under $100', to: '/shop?price=0-99' },
          { label: '$100 to $129', to: '/shop?price=100-129' },
          { label: '$130 to $159', to: '/shop?price=130-159' },
          { label: '$160 and over', to: '/shop?price=160-999' },
        ],
      },
      {
        title: 'By colour',
        links: ['Black', 'White', 'Red', 'Green', 'Blue', 'Pink'].map((c) => ({ label: c, to: `/shop?color=${c}` })),
      },
    ],
    feature: { slug: 'chuck70-split', line: 'Two shoes that met in the middle' },
  },
  { label: 'Sale', to: '/shop?sale=1', sale: true },
]

/** Highlights the item whose query the current page satisfies. */
export function isActive(item: NavItem, pathname: string, search: string) {
  const [path, query = ''] = item.to.split('?')
  if (pathname !== path) return false
  const current = new URLSearchParams(search)
  return [...new URLSearchParams(query)].every(([key, value]) => current.get(key) === value)
}
