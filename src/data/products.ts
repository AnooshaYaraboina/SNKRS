import type { Category, CollectionId, Gender, Product, SizeStock } from '../types/index.ts'

/**
 * Sample catalogue. Names describe real shoes, but prices, stock and
 * popularity are illustrative and are not taken from any retailer.
 */
type Row = {
  slug: string
  style: string
  brand: string
  name: string
  colorway: string
  colors: string[]
  tone: string
  price: number
  was?: number
  gender?: Gender
  category: Category
  in: CollectionId[]
  released: string
  pop: number
  text: string
  upper: string
  sole: string
  profile: 'Low' | 'Mid' | 'High'
}

const rows: Row[] = [
  { slug: 'aj1-high-yellow', style: 'aj1-high', brand: 'Jordan', name: 'Air Jordan 1 High', colorway: 'Yellow / Black / White', colors: ['Yellow', 'Black', 'White'], tone: '#E8B31D', price: 180, category: 'Basketball', in: ['trending', 'limited'], released: '2026-11-20', pop: 98, text: 'The high-top that started the conversation, blocked in yellow and black leather over a white mid-panel. Stiff out of the box, better every month after.', upper: 'Leather', sole: 'Rubber cupsole', profile: 'High' },
  { slug: 'gel1130-gold', style: 'gel-1130', brand: 'ASICS', name: 'GEL-1130', colorway: 'White / Gold', colors: ['White', 'Yellow'], tone: '#E3C98A', price: 100, category: 'Running', in: ['trending', 'new', 'everyday'], released: '2026-12-10', pop: 95, text: 'A late-2000s running shape with open mesh, layered overlays and a gold stripe that catches light. Easy to wear with almost anything.', upper: 'Mesh and synthetic overlays', sole: 'Cushioned foam midsole, rubber outsole', profile: 'Low' },
  { slug: 'samba-white', style: 'samba', brand: 'adidas', name: 'Samba OG', colorway: 'White / Black / Gum', colors: ['White', 'Black'], tone: '#CFC8BE', price: 100, category: 'Lifestyle', in: ['best-sellers', 'everyday'], released: '2026-08-14', pop: 99, text: 'An indoor football shoe that never went back inside. White leather, black stripes, suede toe and a dark gum sole.', upper: 'Leather with suede toe', sole: 'Gum rubber cupsole', profile: 'Low' },
  { slug: 'rsx3-peach', style: 'rs-x3', brand: 'PUMA', name: 'RS-X³', colorway: 'Peach / Coral / Cream', colors: ['Pink', 'Beige'], tone: '#F2A48E', price: 110, was: 140, gender: 'women', category: 'Lifestyle', in: ['trending'], released: '2026-09-02', pop: 88, text: 'Chunky in outline and soft in colour. Suede, mesh and moulded panels stack up over a sculpted midsole.', upper: 'Mesh, suede and synthetic', sole: 'Sculpted foam midsole', profile: 'Low' },
  { slug: 'nb2002r-plum', style: 'nb-2002r', brand: 'New Balance', name: '2002R', colorway: 'Plum / Silver', colors: ['Brown', 'Purple'], tone: '#A98A8C', price: 145, category: 'Lifestyle', in: ['new', 'trending'], released: '2026-12-04', pop: 94, text: 'Washed plum suede over open mesh, with silver at the heel. The kind of colour that goes with more than you expect.', upper: 'Suede and mesh', sole: 'Two-part cushioned midsole', profile: 'Low' },
  { slug: 'am1-orange', style: 'air-max-1', brand: 'Nike', name: 'Air Max 1 Ultra', colorway: 'White / Bright Orange', colors: ['Orange', 'White'], tone: '#F58A4B', price: 150, category: 'Lifestyle', in: ['best-sellers', 'trending'], released: '2026-07-18', pop: 93, text: 'The shoe that put a window in the heel. This one runs perforated white panels into a bright orange mudguard.', upper: 'Perforated synthetic', sole: 'Foam midsole with visible Air unit', profile: 'Low' },
  { slug: 'chuck70-split', style: 'chuck-70', brand: 'Converse', name: 'Chuck 70 High', colorway: 'Red / Black Split', colors: ['Red', 'Black'], tone: '#E2382B', price: 95, category: 'Lifestyle', in: ['limited', 'new'], released: '2026-12-12', pop: 90, text: 'Two shoes that met in the middle. Red canvas in front, black leather behind, one vintage-height sole underneath.', upper: 'Canvas and leather', sole: 'Vulcanised rubber', profile: 'High' },
  { slug: 'gazelle-blue', style: 'gazelle', brand: 'adidas', name: 'Gazelle Indoor', colorway: 'Blue / White / Gum', colors: ['Blue'], tone: '#5E9BD8', price: 120, category: 'Lifestyle', in: ['trending', 'new'], released: '2026-12-01', pop: 92, text: 'Slim, soft and very blue. Suede uppers and pale stripes on a translucent gum sole that wraps up around the toe.', upper: 'Suede', sole: 'Translucent gum rubber', profile: 'Low' },
  { slug: 'nb1906r-silver', style: 'nb-1906r', brand: 'New Balance', name: '1906R', colorway: 'Silver / Black', colors: ['Grey', 'Black'], tone: '#B4B9BD', price: 155, category: 'Running', in: ['new', 'best-sellers'], released: '2026-11-28', pop: 96, text: 'Technical running looks with the volume up: silver mesh, black overlays and a midsole that has plenty going on.', upper: 'Mesh and synthetic overlays', sole: 'Segmented cushioned midsole', profile: 'Low' },
  { slug: 'free-rn-red', style: 'free-rn-flyknit', brand: 'Nike', name: 'Free RN Flyknit', colorway: 'Crimson / White', colors: ['Red'], tone: '#D92534', price: 120, was: 130, category: 'Running', in: ['best-sellers'], released: '2026-05-09', pop: 86, text: 'A sock with a sole. The knit upper moves with your foot and the cut-up midsole bends wherever you do.', upper: 'Engineered knit', sole: 'Flexible segmented foam', profile: 'Low' },
  { slug: 'free-rn-olive', style: 'free-rn-flyknit', brand: 'Nike', name: 'Free RN Flyknit', colorway: 'Olive / White', colors: ['Green'], tone: '#8D9A5B', price: 120, category: 'Running', in: ['everyday'], released: '2026-06-21', pop: 80, text: 'The same flexible knit runner in deep olive. Light enough to forget, quiet enough to wear daily.', upper: 'Engineered knit', sole: 'Flexible segmented foam', profile: 'Low' },
  { slug: 'gelnyc-grey', style: 'gel-nyc', brand: 'ASICS', name: 'GEL-NYC', colorway: 'Oyster Grey / Blue', colors: ['Grey', 'White'], tone: '#B9C0C6', price: 130, category: 'Lifestyle', in: ['trending', 'best-sellers'], released: '2026-10-11', pop: 91, text: 'Several archive runners folded into one city shoe. Grey on grey, with a flash of blue underfoot.', upper: 'Mesh, suede and synthetic', sole: 'Cushioned foam midsole', profile: 'Low' },
  { slug: 'aj12-red', style: 'aj12', brand: 'Jordan', name: 'Air Jordan 12', colorway: 'All Red', colors: ['Red'], tone: '#EE4038', price: 200, category: 'Basketball', in: ['limited'], released: '2026-10-30', pop: 89, text: 'One colour from collar to outsole. Radiating stitch lines do the work that contrast usually does.', upper: 'Nubuck-style leather', sole: 'Rubber with herringbone traction', profile: 'High' },
  { slug: 'af1-white', style: 'air-force-1', brand: 'Nike', name: "Air Force 1 '07", colorway: 'White / White', colors: ['White'], tone: '#C9CED6', price: 115, category: 'Lifestyle', in: ['best-sellers', 'everyday'], released: '2026-01-15', pop: 97, text: 'The one everyone has owned at least once. White leather, perforated toe, a sole that takes years to finish off.', upper: 'Leather', sole: 'Rubber cupsole with Air unit', profile: 'Low' },
  { slug: 'af1-utility', style: 'air-force-1', brand: 'Nike', name: 'Air Force 1 Utility', colorway: 'Black / White', colors: ['Black'], tone: '#8B8F94', price: 130, category: 'Lifestyle', in: ['everyday'], released: '2026-04-03', pop: 82, text: 'A tougher take on the Force, with a tumbled black upper, heel pull tab and printed quarter panel.', upper: 'Tumbled leather', sole: 'Rubber cupsole with Air unit', profile: 'Low' },
  { slug: 'af1-shadow', style: 'air-force-1', brand: 'Nike', name: 'Air Force 1 Shadow', colorway: 'Pastel Multi', colors: ['Pink', 'Purple', 'Yellow'], tone: '#CDB9EE', price: 130, gender: 'women', category: 'Lifestyle', in: ['trending'], released: '2026-08-29', pop: 87, text: 'Everything twice: two swooshes, two mudguards, two heel tabs, stacked in lilac, blush and butter yellow.', upper: 'Leather', sole: 'Layered platform cupsole', profile: 'Low' },
  { slug: 'af1-react', style: 'air-force-1', brand: 'Nike', name: 'Air Force 1 React', colorway: 'White / Black / Red', colors: ['White', 'Black'], tone: '#7FA6F0', price: 130, was: 150, category: 'Lifestyle', in: ['everyday'], released: '2026-03-12', pop: 78, text: 'An outline of a swoosh where the solid one used to be, a big AIR on the sole and softer foam beneath it.', upper: 'Leather and mesh', sole: 'Foam cupsole', profile: 'Low' },
  { slug: 'dunk-high-peach', style: 'dunk-high', brand: 'Nike', name: 'Dunk High', colorway: 'Sand / Peach / Gum', colors: ['Orange', 'Beige'], tone: '#E9A183', price: 135, category: 'Skate', in: ['limited', 'trending'], released: '2026-09-25', pop: 90, text: 'Dusty suede, peach leather and icy laces over a gum sole. Built like a team shoe, coloured like nothing on a team.', upper: 'Suede and leather', sole: 'Gum rubber cupsole', profile: 'High' },
  { slug: 'aj1-mid-red', style: 'aj1-mid', brand: 'Jordan', name: 'Air Jordan 1 Mid', colorway: 'White / Black / Red', colors: ['White', 'Black', 'Red'], tone: '#DF4A3E', price: 125, category: 'Basketball', in: ['best-sellers'], released: '2026-06-06', pop: 92, text: 'A little lower than the High and a little easier to live with. White panels, black toe, red heel.', upper: 'Leather and suede', sole: 'Rubber cupsole', profile: 'Mid' },
  { slug: 'am90-pink', style: 'air-max-90', brand: 'Nike', name: 'Air Max 90 Ultra', colorway: 'White / Pink / Royal', colors: ['Pink', 'White', 'Blue'], tone: '#F27DB4', price: 140, was: 160, gender: 'women', category: 'Lifestyle', in: ['best-sellers'], released: '2026-05-23', pop: 85, text: 'The big-window runner in a woven upper, with hot pink where it counts and a royal swoosh cutting across.', upper: 'Woven textile', sole: 'Foam midsole with visible Air unit', profile: 'Low' },
  { slug: 'nb574-stone', style: 'nb-574', brand: 'New Balance', name: '574', colorway: 'Stone / Cream', colors: ['Beige'], tone: '#BFB19A', price: 90, category: 'Lifestyle', in: ['everyday', 'best-sellers'], released: '2026-02-20', pop: 90, text: 'Suede, mesh and no surprises. The dependable one, in a stone shade that hides a surprising amount of life.', upper: 'Suede and mesh', sole: 'Foam midsole, rubber outsole', profile: 'Low' },
  { slug: 'nb574-lavender', style: 'nb-574', brand: 'New Balance', name: '574', colorway: 'Lavender / Coral', colors: ['Purple', 'Orange'], tone: '#B7ADDC', price: 90, gender: 'women', category: 'Lifestyle', in: ['everyday'], released: '2026-04-17', pop: 79, text: 'The dependable one on a good day: pale lavender with a coral N and a sole that fades to violet.', upper: 'Synthetic and mesh', sole: 'Foam midsole, rubber outsole', profile: 'Low' },
  { slug: 'chuck-red', style: 'chuck-taylor', brand: 'Converse', name: 'Chuck Taylor All Star High', colorway: 'Berry Red', colors: ['Red'], tone: '#5FB3DA', price: 65, category: 'Lifestyle', in: ['everyday', 'best-sellers'], released: '2026-01-28', pop: 88, text: 'Canvas, rubber, eyelets, star. Nothing has needed fixing for about a century. Shown with laces that refuse to behave.', upper: 'Canvas', sole: 'Vulcanised rubber', profile: 'High' },
  { slug: 'chuck70-play', style: 'chuck-70', brand: 'Converse', name: 'Chuck 70 High Play', colorway: 'Milk / Red Heart', colors: ['White', 'Red'], tone: '#E8DFCF', price: 150, category: 'Lifestyle', in: ['limited'], released: '2026-11-06', pop: 93, text: 'Milk-white canvas with a red heart peering over the sidewall. It is watching where you are going.', upper: 'Canvas', sole: 'Vulcanised rubber', profile: 'High' },
  { slug: 'superrep-volt', style: 'superrep-go', brand: 'Nike', name: 'SuperRep Go', colorway: 'Volt / Black', colors: ['Green', 'Yellow'], tone: '#B6E32C', price: 100, category: 'Training', in: ['new'], released: '2026-12-15', pop: 76, text: 'A studio trainer in a colour visible from the back row. The split sole bends at the arch for lunges, planks and leaving quickly.', upper: 'Lightweight mesh', sole: 'Split foam sole', profile: 'Low' },
  { slug: 'oldskool-burgundy', style: 'old-skool', brand: 'Vans', name: 'Old Skool', colorway: 'Burgundy / White', colors: ['Red', 'White'], tone: '#F0AB1F', price: 70, category: 'Skate', in: ['everyday', 'best-sellers'], released: '2026-03-05', pop: 87, text: 'Suede toe, side stripe, waffle grip. Made to be scraped along things.', upper: 'Suede and canvas', sole: 'Vulcanised rubber waffle', profile: 'Low' },
  { slug: 'suede-black', style: 'puma-suede', brand: 'PUMA', name: 'Suede Classic', colorway: 'Black / White', colors: ['Black', 'White'], tone: '#A7A9A6', price: 75, category: 'Lifestyle', in: ['everyday', 'best-sellers'], released: '2026-02-11', pop: 86, text: 'Black suede, a cream formstripe and a thick rubber sole. It has danced, skated and stood around well since long before you.', upper: 'Suede', sole: 'Rubber cupsole', profile: 'Low' },
  { slug: 'speedcat-red', style: 'speedcat', brand: 'PUMA', name: 'Speedcat OG', colorway: 'Red / White', colors: ['Red'], tone: '#E8574A', price: 100, category: 'Lifestyle', in: ['trending', 'new'], released: '2026-12-08', pop: 94, text: 'A racing driver’s shoe: narrow, low and red. The heel wraps upward because it was drawn for pedals.', upper: 'Suede', sole: 'Thin rubber driving sole', profile: 'Low' },
  { slug: 'smash-white', style: 'smash', brand: 'PUMA', name: 'Smash Perf', colorway: 'White / White', colors: ['White'], tone: '#BFC2C4', price: 65, was: 75, category: 'Lifestyle', in: ['everyday'], released: '2026-02-26', pop: 72, text: 'A plain white tennis shoe with a perforated formstripe you only notice up close.', upper: 'Leather', sole: 'Rubber cupsole', profile: 'Low' },
  { slug: 'kayano14-cream', style: 'kayano-14', brand: 'ASICS', name: 'GEL-Kayano 14', colorway: 'Cream / Green', colors: ['White', 'Green'], tone: '#9DB59E', price: 150, category: 'Running', in: ['limited', 'new'], released: '2026-12-18', pop: 97, text: 'Cream mesh ribbed with metallic lines and deep green trim. Serious running engineering that ended up in very good outfits.', upper: 'Mesh and metallic overlays', sole: 'Cushioned foam midsole', profile: 'Low' },
  { slug: 'nb247-olive', style: 'nb-247', brand: 'New Balance', name: '247', colorway: 'Olive / Black', colors: ['Green', 'Black'], tone: '#9A9576', price: 85, was: 110, category: 'Lifestyle', in: ['everyday'], released: '2026-01-30', pop: 74, text: 'Neoprene collar, suede toe, big black N. Named for how often you will reach for it.', upper: 'Mesh and suede', sole: 'Foam midsole', profile: 'Low' },
  { slug: 'nbx90-pink', style: 'nb-x90', brand: 'New Balance', name: 'X-90', colorway: 'Pink / Grey', colors: ['Pink', 'Grey'], tone: '#EDA9B6', price: 95, was: 120, gender: 'women', category: 'Lifestyle', in: ['trending'], released: '2026-03-27', pop: 77, text: 'Pieces of several nineties runners rebuilt in dusty pink suede and mesh.', upper: 'Suede and mesh', sole: 'Foam midsole', profile: 'Low' },
  { slug: 'sl72-red', style: 'sl-72', brand: 'adidas', name: 'SL 72 OG', colorway: 'Solar Red / White', colors: ['Red', 'Orange'], tone: '#F26B57', price: 100, category: 'Running', in: ['trending', 'new'], released: '2026-11-30', pop: 91, text: 'Seventies track speed: thin nylon, suede edges and a flared sole with a toothy outsole.', upper: 'Nylon and suede', sole: 'Lightweight foam wedge', profile: 'Low' },
  { slug: 'campus-brown', style: 'campus', brand: 'adidas', name: 'Campus 00s', colorway: 'Rust / Cream', colors: ['Brown', 'Orange'], tone: '#C98362', price: 110, category: 'Skate', in: ['best-sellers', 'everyday'], released: '2026-10-02', pop: 92, text: 'Puffed up for skaters in the 2000s and still comfortable with it. Rust suede, fat laces, cream sole.', upper: 'Suede', sole: 'Rubber cupsole', profile: 'Low' },
  { slug: 'prophere-teal', style: 'prophere', brand: 'adidas', name: 'Prophere', colorway: 'Teal / Flash Pink', colors: ['Blue', 'Pink'], tone: '#3FA9BE', price: 95, was: 120, category: 'Lifestyle', in: ['limited'], released: '2026-04-24', pop: 70, text: 'Loud above and carved below. Teal knit runs into a pink toe on a sole that looks quarried.', upper: 'Knit textile', sole: 'Textured rubber-wrapped foam', profile: 'Low' },
  { slug: 'deerupt-grey', style: 'deerupt', brand: 'adidas', name: 'Deerupt Runner', colorway: 'Grey / Lime', colors: ['Grey', 'Green'], tone: '#A8AFB0', price: 80, was: 100, category: 'Running', in: ['everyday'], released: '2026-03-19', pop: 69, text: 'A grid stretched over the whole shoe, sole included. Light, bendy and stranger the longer you look.', upper: 'Stretch mesh with grid net', sole: 'Flexible foam', profile: 'Low' },
  { slug: 'lunarcharge-black', style: 'lunarcharge', brand: 'Nike', name: 'LunarCharge Essential', colorway: 'Black / Volt', colors: ['Black', 'Grey'], tone: '#A5AAA3', price: 105, was: 130, category: 'Running', in: ['everyday'], released: '2026-01-22', pop: 71, text: 'Sock-like collar, wedge-shaped sole and tiny hits of volt in the tread. For people who like their running shoes a bit sci-fi.', upper: 'Stretch mesh', sole: 'Lightweight foam', profile: 'Low' },
  { slug: 'legend-black', style: 'legend-essential', brand: 'Nike', name: 'Legend Essential 2', colorway: 'Black / White', colors: ['Black', 'White'], tone: '#E3B4E2', price: 65, category: 'Training', in: ['everyday'], released: '2026-02-05', pop: 73, text: 'Flat, stable and unfussy. A gym shoe that does the lifting without discussing it.', upper: 'Mesh', sole: 'Wide flat rubber', profile: 'Low' },
  { slug: 'kyrie-7', style: 'kyrie-7', brand: 'Nike', name: 'Kyrie 7', colorway: 'Black / Off Noir', colors: ['Black'], tone: '#84B9DD', price: 130, category: 'Basketball', in: ['best-sellers'], released: '2026-05-30', pop: 81, text: 'A curved outsole for sharp cuts and a midfoot that holds on tight. Built for guards, borrowed by everyone.', upper: 'Engineered mesh', sole: 'Curved rubber traction', profile: 'Mid' },
  { slug: 'cortez-white', style: 'cortez', brand: 'Nike', name: 'Cortez', colorway: 'White / Red / Blue', colors: ['White', 'Red'], tone: '#E5574F', price: 90, category: 'Running', in: ['best-sellers', 'everyday'], released: '2026-04-08', pop: 89, text: 'Drawn for distance in the seventies and worn for everything since. A long red swoosh, a blue wedge and a herringbone sole.', upper: 'Leather', sole: 'Foam wedge with herringbone rubber', profile: 'Low' },
  { slug: 'spezial-black', style: 'spezial', brand: 'adidas', name: 'Handball Spezial', colorway: 'Black / White / Gum', colors: ['Black', 'White'], tone: '#B79A7B', price: 110, category: 'Lifestyle', in: ['trending', 'everyday'], released: '2026-09-17', pop: 95, text: 'Made for handball halls, adopted by terraces. Deep black suede and a gum sole that grips polished floors and wet pavements alike.', upper: 'Suede', sole: 'Gum rubber', profile: 'Low' },
  { slug: 'princess-white', style: 'princess', brand: 'Reebok', name: 'Princess', colorway: 'White', colors: ['White'], tone: '#C6CAD3', price: 65, gender: 'women', category: 'Lifestyle', in: ['everyday'], released: '2026-02-14', pop: 75, text: 'A soft white aerobics shoe from the era of step classes. Light, simple and very hard to dress badly.', upper: 'Soft synthetic leather', sole: 'Lightweight foam and rubber', profile: 'Low' },
]

const range = (from: number, to: number) =>
  Array.from({ length: (to - from) * 2 + 1 }, (_, i) => from + i / 2)

const hash = (text: string) => {
  let h = 2166136261
  for (const char of text) h = Math.imul(h ^ char.charCodeAt(0), 16777619)
  return h >>> 0
}

/** Stable, invented stock so every state of the size picker can be exercised. */
function sampleStock(slug: string, gender: Gender): SizeStock[] {
  const sizes = gender === 'women' ? range(3.5, 9) : [...range(4, 12), 13]
  return sizes.map((size) => {
    const roll = hash(`${slug}:${size}`) % 100
    return { size, stock: roll < 18 ? 0 : roll < 32 ? 1 + (roll % 3) : 6 + (roll % 9) }
  })
}

const audience: Record<Gender, string> = { men: "Men's", women: "Women's", unisex: 'Unisex' }

function build(row: Row): Product {
  const { was, in: collections, pop, text, upper, sole, profile, gender = 'unisex', ...rest } = row
  const base = `/images/products/${row.slug}`
  const label = `${row.brand} ${row.name} in ${row.colorway}`
  return {
    ...rest,
    gender,
    compareAt: was,
    collections,
    popularity: pop,
    description: text,
    specs: [
      ['Upper', upper],
      ['Sole', sole],
      ['Profile', profile],
      ['Made for', row.category],
      ['Sizing', `${audience[gender]} sizes`],
      ['Colour', row.colorway],
    ],
    sizes: sampleStock(row.slug, gender),
    images: [
      { kind: 'cut', src: `${base}/cut-1400.webp`, srcSet: `${base}/cut-640.webp 640w, ${base}/cut-1400.webp 1400w`, alt: label },
      { kind: 'photo', src: `${base}/photo-1400.webp`, srcSet: `${base}/photo-700.webp 640w, ${base}/photo-1400.webp 1200w`, alt: `${label}, photographed on location` },
      { kind: 'detail', src: `${base}/detail-1.webp`, alt: `Close view of the ${row.name} upper` },
      { kind: 'detail', src: `${base}/detail-2.webp`, alt: `Close view of the ${row.name} materials` },
    ],
  }
}

export const products: Product[] = rows.map(build)
