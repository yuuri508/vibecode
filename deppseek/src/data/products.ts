import type { CollectionSlug, Product } from '../types'

export const products: Product[] = [
  {
    id: 'chr-01',
    slug: 'nocturne-heritage-36',
    name: 'Héritage 36',
    brand: 'Nocturne',
    type: 'Dress',
    price: 184_000_000,
    images: [
      '/images/nocturne-heritage-36-1.webp',
      '/images/nocturne-heritage-36-2.webp',
      '/images/nocturne-heritage-36-3.webp',
    ],
    collections: ['men', 'women', 'luxury', 'automatic'],
    rating: 4.9,
    reviewCount: 42,
    stock: 4,
    badge: 'Signature',
    createdAt: '2026-09-18',
    shortDescription:
      'An ivory-lacquered dress watch with a diamond-set rose-gold bezel and a hand-finished automatic calibre.',
    description: [
      'A study in restraint, the Héritage 36 pairs an ivory lacquered dial with a bezel set by hand with brilliant-cut diamonds. The 18k rose-gold case measures just 8.4 mm thin, slipping beneath a shirt cuff without ceremony.',
      'Inside, Nocturne’s calibre N-17 is finished with Geneva stripes and a solid gold rotor. The hand-stitched espresso alligator strap is cut from a single hide and closes with a matching rose-gold pin buckle.',
    ],
    highlights: [
      '0.62 ct brilliant-cut diamonds, hand set',
      'In-house automatic calibre with 72-hour reserve',
      'Annual production limited to 300 pieces',
    ],
    specs: {
      caseMaterial: '18k 5N rose gold, diamond-set bezel',
      caseDiameter: '36 mm',
      caseThickness: '8.4 mm',
      movement: 'Automatic, Nocturne calibre N-17',
      powerReserve: '72 hours',
      waterResistance: '50 m / 5 bar',
      crystal: 'Domed sapphire, anti-reflective',
      strap: 'Hand-stitched alligator, espresso',
      clasp: '18k rose-gold pin buckle',
      reference: 'NC-36-RG-01',
      warranty: '5 years international',
    },
    story:
      'The Héritage is the piece Nocturne returns to each season: an exercise in proportion rather than ornament. Its case is turned from a single block of rose gold, then polished for three hours by hand. The dial is lacquered in six successive layers, each cured before the next.',
  },
  {
    id: 'chr-02',
    slug: 'nocturne-lumiere-34',
    name: 'Lumière 34',
    brand: 'Nocturne',
    type: 'Jewellery',
    price: 224_000_000,
    images: [
      '/images/nocturne-lumiere-34-1.webp',
      '/images/nocturne-lumiere-34-2.webp',
      '/images/nocturne-lumiere-34-3.webp',
    ],
    collections: ['women', 'luxury', 'automatic'],
    rating: 4.8,
    reviewCount: 16,
    stock: 2,
    badge: 'New arrival',
    createdAt: '2026-11-20',
    shortDescription:
      'A jewelry watch in warm rose gold, with a diamond-set bezel and a silvered dial that catches the light.',
    description: [
      'Lumière is designed to be worn as jewelry and read as a watch. Its 34 mm case is carved from rose gold and framed by a double row of diamonds, while the silvered dial is finished with a fine vertical brush that plays with candlelight.',
      'The integrated bracelet is articulated in 168 individual links, each polished and assembled by hand. Inside beats an automatic calibre with a 48-hour reserve, visible through a sapphire caseback.',
    ],
    highlights: [
      'Double row of brilliant-cut diamonds',
      'Integrated rose-gold bracelet with 168 links',
      'Automatic calibre N-12 with sapphire caseback',
    ],
    specs: {
      caseMaterial: '18k rose gold, diamond-set bezel',
      caseDiameter: '34 mm',
      caseThickness: '8.8 mm',
      movement: 'Automatic, Nocturne calibre N-12',
      powerReserve: '48 hours',
      waterResistance: '30 m / 3 bar',
      crystal: 'Sapphire, anti-reflective',
      strap: 'Integrated 18k rose-gold bracelet',
      clasp: 'Concealed folding clasp',
      reference: 'NC-34-RG-07',
      warranty: '5 years international',
    },
    story:
      'The first Lumière was made in 1974 for a private client in Paris. The brief was simple: a watch that could be worn with a dinner suit or a bare shoulder. The modern interpretation keeps the original’s low profile and its unusually supple bracelet, refined across five generations of artisans.',
  },
  {
    id: 'chr-03',
    slug: 'meridian-abyss-300',
    name: 'Abyss 300',
    brand: 'Meridian',
    type: 'Diver',
    price: 88_000_000,
    compareAtPrice: 96_500_000,
    images: [
      '/images/meridian-abyss-300-1.webp',
      '/images/meridian-abyss-300-2.webp',
      '/images/meridian-abyss-300-3.webp',
    ],
    collections: ['men', 'sport', 'automatic'],
    rating: 4.8,
    reviewCount: 63,
    stock: 12,
    badge: 'Bestseller',
    createdAt: '2026-06-02',
    shortDescription:
      'A professional 300-metre diver with a fumé blue dial, a luminous bezel and a Milanese steel bracelet.',
    description: [
      'The Abyss was born for the cold water of the North Atlantic. Its 40 mm steel case is rated to 300 metres and fitted with a unidirectional bezel machined from a single piece of steel, with a minute track deep-filled with Super-LumiNova.',
      'The fumé blue dial darkens toward the edge, pulling the eye toward the hands and hour markers. A fine Milanese bracelet is included alongside the integrated dive strap in the presentation case.',
    ],
    highlights: [
      '300 m water resistance, ISO 6425 certified',
      'Unidirectional ceramic bezel with luminous scale',
      'Meridian calibre M-300, 72-hour reserve',
    ],
    specs: {
      caseMaterial: '316L stainless steel, satin finish',
      caseDiameter: '40 mm',
      caseThickness: '11.6 mm',
      movement: 'Automatic, Meridian calibre M-300',
      powerReserve: '72 hours',
      waterResistance: '300 m / 30 bar',
      crystal: 'Sapphire, box-domed, anti-reflective',
      strap: 'Milanese steel bracelet + rubber dive strap',
      clasp: 'Folding diver clasp with micro-adjustment',
      reference: 'MR-40-BL-300',
      warranty: '5 years international',
    },
    story:
      'Meridian built its first dive instrument for a research vessel in 1956. The Abyss is a direct descendant: legible at a glance, simple to service, and engineered to be forgotten on the wrist until it is needed. Every case is pressure-tested twice before it leaves Neuchâtel.',
  },
  {
    id: 'chr-04',
    slug: 'nocturne-marquise-32',
    name: 'Marquise 32',
    brand: 'Nocturne',
    type: 'Jewellery',
    price: 268_000_000,
    images: [
      '/images/nocturne-marquise-32-1.webp',
      '/images/nocturne-marquise-32-2.webp',
      '/images/nocturne-marquise-32-3.webp',
    ],
    collections: ['women', 'luxury', 'automatic'],
    rating: 4.9,
    reviewCount: 27,
    stock: 3,
    badge: 'Limited',
    createdAt: '2025-11-30',
    shortDescription:
      'A midnight mother-of-pearl dial, diamond indices and a rose-gold case — an evening watch with a quiet voice.',
    description: [
      'The Marquise was imagined for the hour after midnight. Its dial is cut from a single sheet of dark mother-of-pearl, its surface shifting from deep blue to near black as the wrist turns. Rose-gold hands and diamond indices are the only interruption.',
      'A soft black satin strap and a 32 mm rose-gold case keep the silhouette light. The automatic calibre N-09 is decorated with a hand-applied Côtes de Genève finish, visible through the caseback.',
    ],
    highlights: [
      'Dark mother-of-pearl dial, unique in every piece',
      'Eight brilliant-cut diamond hour indices',
      'Automatic calibre N-09 with 42-hour reserve',
    ],
    specs: {
      caseMaterial: '18k rose gold, polished',
      caseDiameter: '32 mm',
      caseThickness: '8.2 mm',
      movement: 'Automatic, Nocturne calibre N-09',
      powerReserve: '42 hours',
      waterResistance: '30 m / 3 bar',
      crystal: 'Sapphire, anti-reflective',
      strap: 'Black satin, hand-finished',
      clasp: 'Rose-gold ardillon buckle',
      reference: 'NC-32-RG-04',
      warranty: '5 years international',
    },
    story:
      'Nocturne’s studio keeps a small archive of dial materials collected over four decades. The mother-of-pearl used for the Marquise is selected for the depth of its iridescence, then cut at a precise angle so that the pattern radiates from the centre of the dial. Fewer than 90 pieces are made each year.',
  },
  {
    id: 'chr-05',
    slug: 'aurel-epure-38',
    name: 'Épure 38',
    brand: 'Aurel',
    type: 'Dress',
    price: 142_000_000,
    images: [
      '/images/aurel-epure-38-1.webp',
      '/images/aurel-epure-38-2.webp',
      '/images/aurel-epure-38-3.webp',
    ],
    collections: ['men', 'women', 'luxury', 'automatic'],
    rating: 4.7,
    reviewCount: 31,
    stock: 6,
    createdAt: '2026-03-14',
    shortDescription:
      'A pared-back three-hand watch with a silvered dial, a slim steel case and an exceptionally quiet automatic movement.',
    description: [
      'Épure is what remains when everything unnecessary has been taken away. The 38 mm case is slim enough to disappear under a cuff, finished with a narrow polished bezel and brushed flanks that soften with wear.',
      'The silvered dial carries applied white-gold indices and a small date aperture at six o’clock. The automatic calibre A-12 is tuned for a 65-hour reserve and finished with a hand-brushed rotor.',
    ],
    highlights: [
      '7.9 mm slim steel case',
      'Applied white-gold indices and railroad minute track',
      'Aurel calibre A-12 with 65-hour reserve',
    ],
    specs: {
      caseMaterial: '316L stainless steel, polished and brushed',
      caseDiameter: '38 mm',
      caseThickness: '7.9 mm',
      movement: 'Automatic, Aurel calibre A-12',
      powerReserve: '65 hours',
      waterResistance: '50 m / 5 bar',
      crystal: 'Flat sapphire, anti-reflective',
      strap: 'Black grained calfskin',
      clasp: 'Steel pin buckle',
      reference: 'AU-38-ST-12',
      warranty: '5 years international',
    },
    story:
      'Aurel has made quiet watches in Geneva since 1874. The Épure follows the same rule as the maison’s earliest pocket watches: a dial should be readable across a room, and nothing should be there that does not need to be. The result is a watch that feels at home with a suit or a linen shirt.',
  },
  {
    id: 'chr-06',
    slug: 'vantage-traveller-gmt',
    name: 'Traveller GMT',
    brand: 'Vantage',
    type: 'GMT',
    price: 198_000_000,
    compareAtPrice: 215_000_000,
    images: [
      '/images/vantage-traveller-gmt-1.webp',
      '/images/vantage-traveller-gmt-2.webp',
      '/images/vantage-traveller-gmt-3.webp',
    ],
    collections: ['men', 'luxury', 'sport', 'automatic'],
    rating: 4.8,
    reviewCount: 22,
    stock: 5,
    badge: "Editor's pick",
    createdAt: '2026-08-22',
    shortDescription:
      'A two-tone travel watch with a sunburst midnight dial, a second time zone and a bracelet made for movement.',
    description: [
      'The Traveller was designed for the space between departure and arrival. A fourth hand circles the dial once every 24 hours, reading home time against a brushed gold 24-hour track; the local hour hand jumps independently in one-hour increments.',
      'The 40 mm case is cut from steel and capped with an 18k yellow-gold bezel. The five-link bracelet is articulated to follow the wrist without pinching, and a quick-release system lets it be swapped for a leather strap in seconds.',
    ],
    highlights: [
      'Jumping-hour GMT with independent local time',
      'Steel and 18k yellow-gold case',
      'Quick-release five-link bracelet',
    ],
    specs: {
      caseMaterial: 'Steel with 18k yellow-gold bezel',
      caseDiameter: '40 mm',
      caseThickness: '11.2 mm',
      movement: 'Automatic, Vantage calibre V-24 GMT',
      powerReserve: '48 hours',
      waterResistance: '100 m / 10 bar',
      crystal: 'Sapphire, anti-reflective',
      strap: 'Steel and gold five-link bracelet',
      clasp: 'Folding clasp with 5 mm adjustment',
      reference: 'VT-40-SG-24',
      warranty: '5 years international',
    },
    story:
      'Vantage made instruments for surveyors and pilots before it made watches for cities. The Traveller keeps that practical DNA: a clear dial, a bezel that can be read at a glance, and a movement designed to be adjusted without drama. It is the watch we reach for on the way to the airport.',
  },
  {
    id: 'chr-07',
    slug: 'severin-chronograph-42',
    name: 'Chronograph 42',
    brand: 'Severin',
    type: 'Chronograph',
    price: 128_000_000,
    images: [
      '/images/severin-chronograph-42-1.webp',
      '/images/severin-chronograph-42-2.webp',
      '/images/severin-chronograph-42-3.webp',
    ],
    collections: ['men', 'luxury', 'sport', 'automatic'],
    rating: 4.8,
    reviewCount: 45,
    stock: 8,
    createdAt: '2025-10-05',
    shortDescription:
      'A column-wheel chronograph with a silvered dial, a 42 mm steel case and the crispest pushers in its class.',
    description: [
      'Severin’s chronographs have always been tools first. The 42 mm case is brushed on the flanks and polished on the bezel, framing a silvered dial with three stepped counters and a tachymeter scale that is actually usable.',
      'The calibre S-13 uses a column wheel and a vertical clutch, giving the chronograph a light, precise action. A sapphire caseback reveals the movement’s Geneva stripes and the skeletonised rotor.',
    ],
    highlights: [
      'Column-wheel chronograph with vertical clutch',
      'Silvered dial with stepped counters',
      'Automatic calibre S-13, 60-hour reserve',
    ],
    specs: {
      caseMaterial: '316L stainless steel',
      caseDiameter: '42 mm',
      caseThickness: '13.8 mm',
      movement: 'Automatic, Severin calibre S-13',
      powerReserve: '60 hours',
      waterResistance: '100 m / 10 bar',
      crystal: 'Sapphire, box-domed, anti-reflective',
      strap: 'Brushed steel bracelet',
      clasp: 'Folding clasp',
      reference: 'SV-42-ST-13',
      warranty: '5 years international',
    },
    story:
      'Founded in Lucerne in 1946, Severin built timing equipment for alpine rally teams before turning to wrist chronographs. The Chronograph 42 is the maison’s modern flagship: a watch that can time a lap, a meeting, or the last hour of daylight without asking for attention.',
  },
  {
    id: 'chr-08',
    slug: 'vantage-verdant-39',
    name: 'Verdant 39',
    brand: 'Vantage',
    type: 'Diver',
    price: 112_000_000,
    images: [
      '/images/vantage-aviator-bronze-1.webp',
      '/images/vantage-aviator-bronze-2.webp',
      '/images/vantage-aviator-bronze-3.webp',
    ],
    collections: ['men', 'sport', 'automatic'],
    rating: 4.7,
    reviewCount: 38,
    stock: 7,
    createdAt: '2026-05-17',
    shortDescription:
      'A bronze diver with a forest-green ceramic bezel that will patina slowly, season after season.',
    description: [
      'Bronze is a material that refuses to stay new. The Verdant’s CuSn8 case and bracelet begin warm and bright, then darken with salt, sun and time into something entirely personal.',
      'The dial is a deep matte green, matched to the ceramic bezel insert and framed by a domed sapphire crystal. Inside, the automatic calibre V-8 is protected to 200 metres and wound by a bronze rotor, an unusual detail visible through the caseback.',
    ],
    highlights: [
      'CuSn8 bronze case and bracelet, uncoated',
      'Green ceramic bezel insert',
      '200 m water resistance, bronze rotor',
    ],
    specs: {
      caseMaterial: 'CuSn8 bronze, brushed',
      caseDiameter: '39 mm',
      caseThickness: '12.1 mm',
      movement: 'Automatic, Vantage calibre V-8',
      powerReserve: '56 hours',
      waterResistance: '200 m / 20 bar',
      crystal: 'Domed sapphire, anti-reflective',
      strap: 'Bronze bracelet with micro-adjustment',
      clasp: 'Folding bronze clasp',
      reference: 'VT-39-BZ-08',
      warranty: '5 years international',
    },
    story:
      'Vantage’s archive contains a bronze compass made for a 1932 expedition to Greenland. The Verdant revives that material for a new generation of travellers, not as a finish but as a living surface. Each watch arrives with a soft cloth and a note: the patina is yours to write.',
  },
  {
    id: 'chr-09',
    slug: 'aurel-vendome-28',
    name: 'Vendôme 28',
    brand: 'Aurel',
    type: 'Jewellery',
    price: 89_000_000,
    compareAtPrice: 98_000_000,
    images: [
      '/images/aurel-vendome-28-1.webp',
      '/images/aurel-vendome-28-2.webp',
      '/images/aurel-vendome-28-3.webp',
    ],
    collections: ['women', 'luxury', 'automatic'],
    rating: 4.9,
    reviewCount: 52,
    stock: 9,
    badge: 'Icon',
    createdAt: '2025-09-12',
    shortDescription:
      'A rectangular gold watch with Roman numerals and a link bracelet that wears like a piece of jewelry.',
    description: [
      'The Vendôme takes its proportions from a 1920s powder compact. Its rectangular 28 by 35 mm case is polished on every surface, with a white enamel dial, Roman numerals and a small seconds hand at six.',
      'The bracelet is the signature: a supple run of polished gold links that taper toward the clasp and drape rather than sit. An automatic calibre A-03 provides 42 hours of reserve inside a case just 7.6 mm thick.',
    ],
    highlights: [
      'Curved rectangular case, 18k yellow gold',
      'White enamel dial with Roman numerals',
      'Articulated bracelet with 92 hand-finished links',
    ],
    specs: {
      caseMaterial: '18k yellow gold, polished',
      caseDiameter: '28 × 35 mm',
      caseThickness: '7.6 mm',
      movement: 'Automatic, Aurel calibre A-03',
      powerReserve: '42 hours',
      waterResistance: '30 m / 3 bar',
      crystal: 'Sapphire, anti-reflective',
      strap: '18k yellow-gold link bracelet',
      clasp: 'Concealed folding clasp',
      reference: 'AU-28-YG-03',
      warranty: '5 years international',
    },
    story:
      'The original Vendôme was a gift from Aurel’s founder to his daughter in 1928. It was lost, found, and lost again before being rediscovered in the maison’s archive in 2014. The modern edition preserves the curved case and enamel dial, with a bracelet re-engineered for daily wear.',
  },
  {
    id: 'chr-10',
    slug: 'meridian-terra-44',
    name: 'Terra 44',
    brand: 'Meridian',
    type: 'Chronograph',
    price: 69_000_000,
    compareAtPrice: 76_500_000,
    images: [
      '/images/meridian-terra-44-1.webp',
      '/images/meridian-terra-44-2.webp',
      '/images/meridian-terra-44-3.webp',
    ],
    collections: ['men', 'sport', 'automatic'],
    rating: 4.6,
    reviewCount: 71,
    stock: 15,
    badge: 'New arrival',
    createdAt: '2026-11-02',
    shortDescription:
      'A blacked-out sports chronograph with gold accents, built for gravel roads and long weekends.',
    description: [
      'Terra is Meridian’s most extroverted watch. The 44 mm case is treated with a matte black DLC coating, then contrasted with gold-plated pushers, hands and subdial rings. The effect is purposeful rather than flashy.',
      'A domed sapphire crystal covers a dial with a day-date window and three chronograph counters. The automatic calibre M-44 is shock-resistant to 5,000 G and rated to 200 metres, with a rubber strap that can be rinsed clean after a weekend outdoors.',
    ],
    highlights: [
      'Matte black DLC-coated steel case',
      'Shock-resistant to 5,000 G',
      '200 m water resistance with rubber strap',
    ],
    specs: {
      caseMaterial: 'DLC-coated stainless steel',
      caseDiameter: '44 mm',
      caseThickness: '14.2 mm',
      movement: 'Automatic, Meridian calibre M-44',
      powerReserve: '48 hours',
      waterResistance: '200 m / 20 bar',
      crystal: 'Domed sapphire, anti-reflective',
      strap: 'Black rubber, quick-release',
      clasp: 'DLC steel pin buckle',
      reference: 'MR-44-BK-44',
      warranty: '5 years international',
    },
    story:
      'Terra began as a watch for the support crews of an endurance rally. It needed a dial that could be read through dust, a case that could survive a dropped tool, and a strap that could be cleaned in a river. The production version is more comfortable, but the brief has not changed.',
  },
]

const slugAliases: Record<string, string> = {
  'vantage-aviator-bronze': 'vantage-verdant-39',
}

export function getProductBySlug(slug: string): Product | undefined {
  const resolved = slugAliases[slug] ?? slug
  return products.find((product) => product.slug === resolved)
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getProductsByCollection(collection: CollectionSlug): Product[] {
  return products.filter((product) => product.collections.includes(collection))
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const shared = products.filter(
    (candidate) =>
      candidate.id !== product.id &&
      candidate.collections.some((collection) => product.collections.includes(collection)),
  )
  const sameBrand = shared.filter((candidate) => candidate.brand === product.brand)
  return [...new Set([...sameBrand, ...shared])].slice(0, limit)
}
