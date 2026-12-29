import { Star } from 'lucide-react'
import { sampleReviews } from '../../data/reviews.ts'
import type { Product } from '../../types/index.ts'

export function Reviews({ product }: { product: Product }) {
  const reviews = sampleReviews(product.slug)
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  return (
    <section aria-labelledby="reviews" className="shell grid gap-8 border-t border-line py-14 lg:grid-cols-[1fr_2fr] lg:py-24">
      <div>
        <h2 id="reviews" className="type-title text-[clamp(2rem,3.4vw,3.25rem)]">
          Reviews
        </h2>
        <p className="mt-4 flex items-center gap-3">
          <span className="nums type-name text-2xl">{average.toFixed(1)}</span>
          <Stars rating={Math.round(average)} />
        </p>
        <p className="mt-3 max-w-xs text-sm text-graphite">These are sample reviews that show the layout. They were not written by customers.</p>
      </div>
      <ul className="divide-y divide-line border-t border-line lg:border-t-0">
        {reviews.map((review) => (
          <li key={review.author} className="grid gap-2 py-6 first:lg:pt-0 sm:grid-cols-[11rem_1fr]">
            <div>
              <Stars rating={review.rating} />
              <p className="mt-1.5 text-sm text-graphite">{review.author}</p>
            </div>
            <div>
              <h3 className="type-name text-lg">{review.title}</h3>
              <p className="mt-1 max-w-prose">{review.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={16} strokeWidth={1.5} fill={n <= rating ? 'currentColor' : 'none'} />
      ))}
    </span>
  )
}
