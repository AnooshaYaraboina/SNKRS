import { Link } from '../common/Link.tsx'
import { Reveal } from '../common/Reveal.tsx'

const swatches = [
  { slug: 'af1-brown', shot: 'detail-1', name: 'Canvas and corduroy', text: 'Workwear cloth softens at the bends first. Brush it dry, never soak it.', to: '/help/care', cta: 'How to look after it' },
  { slug: 'free-rn-red', shot: 'detail-2', name: 'Engineered knit', text: 'One continuous yarn, looser where the foot flexes and tighter where it needs holding.', to: '/product/free-rn-red', cta: 'See the Free RN' },
  { slug: 'nbx90-pink', shot: 'detail-1', name: 'Suede and mesh', text: 'Suede takes the knocks, mesh lets the heat out. Most good runners are an argument between the two.', to: '/product/nbx90-pink', cta: 'See the X-90' },
]

export function Materials() {
  return (
    <section aria-labelledby="materials" className="shell pb-20 lg:pb-32">
      <div className="mb-10 grid gap-4 lg:grid-cols-2 lg:items-end">
        <h2 id="materials" className="type-title max-w-[12ch] text-[clamp(2rem,4vw,3.75rem)]">
          Get closer than the shop would let you
        </h2>
        <p className="max-w-md text-graphite lg:justify-self-end">What a shoe is made of decides how it ages. It is worth a look before you fall for a colour.</p>
      </div>
      <ul className="grid gap-x-5 gap-y-10 md:grid-cols-12">
        {swatches.map((s, i) => (
          <li key={s.slug} className={['md:col-span-6', 'md:col-span-3 md:mt-24', 'md:col-span-3 md:mt-48'][i]}>
            <Reveal delay={i * 0.08}>
              <div className={i === 0 ? 'aspect-[5/4] overflow-hidden' : 'aspect-[3/4] overflow-hidden'}>
                <img src={`/images/products/${s.slug}/${s.shot}.webp`} alt={`Macro view of ${s.name.toLowerCase()}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-106" />
              </div>
              <h3 className="type-name mt-4 text-lg">{s.name}</h3>
              <p className="mt-1 max-w-sm text-graphite">{s.text}</p>
              <Link to={s.to} className="link mt-3 inline-block text-sm">
                {s.cta}
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
