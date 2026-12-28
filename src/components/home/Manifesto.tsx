import { Link } from '../common/Link.tsx'
import { Parallax } from '../common/Parallax.tsx'
import { Reveal } from '../common/Reveal.tsx'

export function Manifesto() {
  return (
    <section aria-labelledby="manifesto" className="bg-night text-white">
      <div className="shell grid gap-x-5 gap-y-12 py-16 lg:grid-cols-12 lg:py-32">
        <Parallax name="rooftop" alt="Someone in black, white and orange Air Jordan 1 lows sitting on a ledge above office blocks" sizes="(min-width: 1024px) 42vw, 100vw" className="aspect-[4/5] lg:col-span-5 lg:row-span-2 lg:aspect-auto lg:min-h-[48rem]" position="50% 70%" />
        <Reveal className="lg:col-span-7 lg:pl-10">
          <h2 id="manifesto" className="type-title text-[clamp(2.75rem,6.6vw,7rem)]">
            A crease is a good sign.
          </h2>
          <div className="mt-8 max-w-xl space-y-4 text-lg text-ash">
            <p>Somewhere a perfect pair is sitting in a sealed box, going up in value and nowhere else. We are not that shop.</p>
            <p>We sell sneakers to people who take the long way home. Scuffs, creases and grey laces are what a good year looks like from the ankle down.</p>
          </div>
          <Link to="/help/about" className="link mt-8 inline-block font-medium">
            More about SNKRS
          </Link>
        </Reveal>
        <Parallax name="pavement" alt="Worn orange and white Air Max 90s with yellow socks on a kerb" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[3/2] self-end lg:col-span-6 lg:col-start-7" />
      </div>
    </section>
  )
}
