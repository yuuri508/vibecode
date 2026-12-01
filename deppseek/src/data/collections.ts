import type { CollectionMeta } from '../types'

export const collections: CollectionMeta[] = [
  {
    slug: 'men',
    name: "Men's Watches",
    shortName: 'Men',
    label: 'For him',
    image: '/images/collection-men.webp',
    description:
      'Instruments of character — from dress watches cut close to the wrist to tool watches built for the long way home.',
    editorial:
      'A man’s watch should not announce itself. It should reward a second look. Our men’s edit brings together quiet dress pieces, capable divers and chronographs with a clear sense of purpose.',
  },
  {
    slug: 'women',
    name: "Women's Watches",
    shortName: 'Women',
    label: 'For her',
    image: '/images/collection-women.webp',
    description:
      'Jewel-like proportions, considered materials and dials that shift with the light. Watches designed to be worn, not saved.',
    editorial:
      'The best women’s watches are not smaller versions of men’s. They have their own architecture: curved cases, supple bracelets and dials treated like marquetry. This is a collection of pieces chosen for the wrist first.',
  },
  {
    slug: 'luxury',
    name: 'Luxury Watches',
    shortName: 'Luxury',
    label: 'The icons',
    image: '/images/collection-luxury.webp',
    description:
      'Rare references, precious materials and finishing measured in hours. The pieces that define a collection.',
    editorial:
      'These are the watches that hold their value and their silence. Each is chosen for the quality of its finishing, the integrity of its movement and the discipline of its design.',
  },
  {
    slug: 'sport',
    name: 'Sport Watches',
    shortName: 'Sport',
    label: 'In motion',
    image: '/images/collection-sport.webp',
    description:
      'Dive, travel and chronograph watches with legibility at speed and the build to take a knock.',
    editorial:
      'A sports watch is a tool before it is a luxury. We look for clear dials, secure clasps and movements that can be serviced for decades — then for the details that make them worth wearing every day.',
  },
  {
    slug: 'automatic',
    name: 'Automatic Watches',
    shortName: 'Automatic',
    label: 'Mechanical art',
    image: '/images/collection-automatic.webp',
    description:
      'A rotor, a mainspring and a few hundred parts. The quiet pleasure of a watch that winds itself as you move.',
    editorial:
      'Automatic movements turn the motion of the wrist into energy. The best of them add something more: a balance wheel beating at a steady frequency, a rotor finished by hand, a power reserve you can rely on.',
  },
]

export function getCollection(slug: string): CollectionMeta | undefined {
  return collections.find((collection) => collection.slug === slug)
}
