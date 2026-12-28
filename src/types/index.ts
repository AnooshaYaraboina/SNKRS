export type Gender = 'men' | 'women' | 'unisex'
export type Category = 'Running' | 'Lifestyle' | 'Basketball' | 'Training' | 'Skate'
export type CollectionId = 'trending' | 'new' | 'best-sellers' | 'limited' | 'everyday'
export type SizeSystem = 'US M' | 'US W' | 'UK' | 'EU' | 'CM'

export interface SizeStock {
  /** Canonical key: US men's size. Converted for display only. */
  size: number
  /** Sample quantity. Not connected to real inventory. */
  stock: number
}

export interface ProductImage {
  src: string
  srcSet?: string
  alt: string
  /** `cut` images are transparent and sit on a coloured stage. */
  kind: 'cut' | 'photo' | 'detail'
}

export interface Product {
  slug: string
  /** Colourways of the same shoe share a style. */
  style: string
  brand: string
  name: string
  colorway: string
  /** Families used by the colour filter. */
  colors: string[]
  /** Background colour taken from the shoe. Drives stages across the site. */
  tone: string
  price: number
  compareAt?: number
  gender: Gender
  category: Category
  collections: CollectionId[]
  released: string
  /** Sample popularity score, used for sorting only. */
  popularity: number
  description: string
  specs: [label: string, value: string][]
  sizes: SizeStock[]
  images: ProductImage[]
}

export interface Collection {
  id: CollectionId
  name: string
  blurb: string
  heroSlug: string
}

export interface CartLine {
  id: string
  slug: string
  size: number
  quantity: number
  maxQuantity: number
  brand: string
  name: string
  colorway: string
  price: number
  compareAt?: number
  gender: Gender
  image: string
  tone: string
}

export interface Review {
  author: string
  rating: number
  title: string
  body: string
}
