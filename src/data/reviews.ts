import type { Review } from '../types/index.ts'

/** Placeholder copy shown under a visible "sample reviews" label. */
const pool: Review[] = [
  { author: 'Sample reviewer A', rating: 5, title: 'Straight into rotation', body: 'Colour matched the photos. I have worn them most days since and they clean up well.' },
  { author: 'Sample reviewer B', rating: 4, title: 'Better in person', body: 'The materials look richer than on screen. Laces are longer than they need to be.' },
  { author: 'Sample reviewer C', rating: 4, title: 'Needed a week', body: 'A little stiff on day one, comfortable by day seven.' },
  { author: 'Sample reviewer D', rating: 5, title: 'Second pair', body: 'Wore the first pair until the tread went. That is the best thing I can say about a shoe.' },
  { author: 'Sample reviewer E', rating: 3, title: 'Good, mind the rain', body: 'Great shape and colour, but I would keep them away from puddles.' },
]

export function sampleReviews(slug: string): Review[] {
  const start = slug.length % pool.length
  return [0, 1, 2].map((i) => pool[(start + i * 2) % pool.length])
}
