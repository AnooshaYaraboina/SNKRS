export interface Credit {
  /** Product slug or editorial image name. */
  slug: string
  title: string
  by: string
  license: string
  href: string
}

/** Sources for every photo. Backgrounds were removed and images were levelled and cropped. */
export const credits: Credit[] = [
  { slug: 'aj1-high-yellow', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1597248881519-db089d3744a5' },
  { slug: 'aj1-mid-red', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634' },
  { slug: 'aj12-red', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1575537302964-96cd47c06b1b' },
  { slug: 'dunk-high-peach', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1584735175315-9d5df23860e6' },
  { slug: 'af1-react', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1579338559194-a162d19bf842' },
  { slug: 'af1-shadow', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a' },
  { slug: 'af1-utility', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f' },
  { slug: 'am90-pink', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06' },
  { slug: 'am1-orange', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb' },
  { slug: 'superrep-volt', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa' },
  { slug: 'legend-black', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1605408499391-6368c628ef42' },
  { slug: 'kyrie-7', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329' },
  { slug: 'lunarcharge-black', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d' },
  { slug: 'af1-white', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28' },
  { slug: 'free-rn-olive', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1582588678413-dbf45f4823e9' },
  { slug: 'free-rn-red', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff' },
  { slug: 'chuck-red', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3' },
  { slug: 'chuck70-split', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1617606002806-94e279c22567' },
  { slug: 'chuck70-play', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1621665421558-831f91fd0500' },
  { slug: 'oldskool-burgundy', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77' },
  { slug: 'nb247-olive', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1539185441755-769473a23570' },
  { slug: 'nbx90-pink', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2' },
  { slug: 'nb574-lavender', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1465453869711-7e174808ace9' },
  { slug: 'prophere-teal', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1520256862855-398228c41684' },
  { slug: 'deerupt-grey', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1562183241-b937e95585b6' },
  { slug: 'rsx3-peach', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1608667508764-33cf0726b13a' },
  { slug: 'smash-white', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5' },
  { slug: 'nb2002r-plum', title: 'New Balance 2002R', by: 'LeDroider', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:New_Balance_2002R.jpg' },
  { slug: 'nb1906r-silver', title: 'New Balance 1906R', by: 'LeDroider', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:New_Balance_1906R.jpg' },
  { slug: 'nb574-stone', title: 'New Balance 574', by: 'LeDroider', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:New_Balance_574.jpg' },
  { slug: 'samba-white', title: 'Adidas Samba OG', by: 'LeDroider', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:Adidas_Samba_OG.jpg' },
  { slug: 'gel1130-gold', title: 'Asics Gel-1130', by: 'LeDroider', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:Asics_Gel-1130.jpg' },
  { slug: 'gelnyc-grey', title: 'Asics Gel-NYC 2', by: 'LeDroider', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:Asics_Gel-NYC_2.jpg' },
  { slug: 'kayano14-cream', title: 'Gel-Kayano 14 Artizia', by: 'LeDroider', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:Gel-Kayano_14_Artizia.jpg' },
  { slug: 'suede-black', title: 'Puma Suede', by: 'LeDroider', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:Puma_Suede.jpg' },
  { slug: 'speedcat-red', title: 'Puma Speedcat', by: 'LeDroider', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:Puma_Speedcat.jpg' },
  { slug: 'gazelle-blue', title: 'Adidas Gazelle Indoor', by: 'LeDroider', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:Adidas_Gazelle_Indoor.jpg' },
  { slug: 'sl72-red', title: 'Adidas SL 72 OG', by: 'LeDroider', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:Adidas_SL_72_OG.jpg' },
  { slug: 'cortez-white', title: 'Nike Cortez', by: 'LeDroider', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:Nike_Cortez.jpg' },
  { slug: 'campus-brown', title: 'Adidas Campus 00s', by: 'LeDroider', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:Adidas_Campus_00s.jpg' },
  { slug: 'spezial-black', title: 'Adidas Handball Spezial', by: 'LeDroider', license: 'CC0', href: 'https://commons.wikimedia.org/wiki/File:Adidas_Handball_Spezial.jpg' },
  { slug: 'princess-white', title: 'ReebokPrincesswhite2', by: 'Lacats98', license: 'Public domain', href: 'https://commons.wikimedia.org/wiki/File:ReebokPrincesswhite2.jpg' },
  { slug: 'rooftop', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1556906781-9a412961c28c' },
  { slug: 'pavement', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782' },
  { slug: 'af1-brown', title: '', by: '', license: 'Unsplash License', href: 'https://images.unsplash.com/photo-1549298916-b41d501d3772' },
]
