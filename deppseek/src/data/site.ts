import type {
  InfoPageContent,
  Maison,
  Testimonial,
} from '../types'

export const site = {
  name: 'CHRONOS WATCHES',
  email: 'care@chronoswatches.vn',
  appointmentsEmail: 'appointments@chronoswatches.vn',
  phone: '+84 28 3822 1987',
  phoneHref: '+842838221987',
  founded: 1987,
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/' },
  ],
  boutiques: [
    {
      city: 'Ho Chi Minh City',
      name: 'Chronos Saigon',
      address: '12 Đồng Khởi, Bến Nghé, District 1',
      hours: 'Mon–Sat, 10:00–20:00 · Sun by appointment',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=12+%C4%90%E1%BB%93ng+Kh%E1%BB%9Fi+District+1+Ho+Chi+Minh+City',
    },
    {
      city: 'Hanoi',
      name: 'Chronos Hanoi',
      address: '28 Tràng Tiền, Hoàn Kiếm',
      hours: 'Mon–Sat, 10:00–19:30 · Sun by appointment',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=28+Tr%C3%A0ng+Ti%E1%BB%81n+Ho%C3%A0n+Ki%E1%BA%BFm+Hanoi',
    },
  ],
}

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/collections' },
  { label: 'Men', to: '/collections/men' },
  { label: 'Women', to: '/collections/women' },
  { label: 'About Us', to: '/about' },
]

export const maisons: Maison[] = [
  {
    name: 'Aurel',
    city: 'Geneva',
    founded: '1874',
    note: 'Architectural cases and quiet dials, made with an almost stubborn sense of proportion.',
  },
  {
    name: 'Nocturne',
    city: 'Paris',
    founded: '1921',
    note: 'Poetic complications, jewellery finishing and a particular affinity for the evening.',
  },
  {
    name: 'Meridian',
    city: 'Neuchâtel',
    founded: '1956',
    note: 'Professional instruments designed for salt water, altitude and the edge of the map.',
  },
  {
    name: 'Severin',
    city: 'Lucerne',
    founded: '1946',
    note: 'Chronographs tuned on alpine roads, with pushers made for gloved hands.',
  },
  {
    name: 'Vantage',
    city: 'London',
    founded: '1892',
    note: 'Field watches with an explorer’s patience and a weakness for beautiful patina.',
  },
]

export const testimonials: Testimonial[] = [
  {
    quote:
      'The watch arrived exactly as it looked in the atelier photographs — and the hand-written note was a detail I did not expect. The whole process felt considered.',
    name: 'Linh Nguyễn',
    location: 'Ho Chi Minh City',
    product: 'Nocturne Héritage 36',
    rating: 5,
  },
  {
    quote:
      'I have bought watches in Tokyo and Geneva. Chronos is the first place in Vietnam where the conversation was about the movement, not the price tag.',
    name: 'Julian Becker',
    location: 'Singapore',
    product: 'Aurel Épure 38',
    rating: 5,
  },
  {
    quote:
      'The Traveller GMT has become my default. It survived a month of airports, looks better with a few scratches, and the bracelet is genuinely comfortable.',
    name: 'Mai Trần',
    location: 'Hanoi',
    product: 'Vantage Traveller GMT',
    rating: 5,
  },
  {
    quote:
      'A rare thing: a boutique that lets you take your time. They opened three references for me, made tea, and never once mentioned a discount.',
    name: 'Sophie Laurent',
    location: 'Paris',
    product: 'Nocturne Marquise 32',
    rating: 5,
  },
]

export const reviewPool = [
  {
    title: 'Even better on the wrist',
    body: 'The photographs do not capture how the case catches light. The finishing is soft rather than flashy, and the proportions are exactly right on a 17 cm wrist.',
    author: 'Anh P.',
    location: 'Hanoi',
    rating: 5,
    date: '14 November 2026',
  },
  {
    title: 'A watch I keep reaching for',
    body: 'Three months in and it has barely left my wrist. The movement is quiet, the strap has broken in beautifully, and the dial is legible in every light.',
    author: 'Daniel R.',
    location: 'Singapore',
    rating: 5,
    date: '2 October 2026',
  },
  {
    title: 'Worth the wait',
    body: 'Delivery took a little longer than expected because the watch was being regulated. Chronos kept me informed at every step. The presentation is impeccable.',
    author: 'Thảo V.',
    location: 'Ho Chi Minh City',
    rating: 5,
    date: '19 September 2026',
  },
  {
    title: 'Quietly excellent',
    body: 'No logos shouting across the room, no unnecessary complications. Just a very well-made object that makes me smile when I check the time.',
    author: 'Marcus L.',
    location: 'London',
    rating: 5,
    date: '7 August 2026',
  },
  {
    title: 'The right kind of luxury',
    body: 'The boutique experience was unhurried and genuinely knowledgeable. I left with the watch I wanted rather than the one I was expected to buy.',
    author: 'Yuki T.',
    location: 'Tokyo',
    rating: 5,
    date: '28 June 2026',
  },
  {
    title: 'My first serious watch',
    body: 'I spent months deciding. The team sent extra photographs and a video of the actual piece before I committed. It is even better than I hoped.',
    author: 'Ngọc H.',
    location: 'Đà Nẵng',
    rating: 5,
    date: '11 May 2026',
  },
]

export const infoPages: InfoPageContent[] = [
  {
    slug: 'shipping',
    title: 'Shipping & delivery',
    eyebrow: 'Client care',
    intro:
      'Every Chronos timepiece is collected, inspected and packed by hand before it leaves our atelier. Delivery is insured in full from our door to yours.',
    sections: [
      {
        heading: 'Complimentary insured delivery',
        paragraphs: [
          'We offer complimentary, fully insured delivery on every order within Vietnam. Each parcel travels in a discreet, double-boxed presentation case and requires an adult signature on arrival.',
          'Orders are typically dispatched within 1–2 business days. Made-to-order and special-order pieces may require 5–10 business days for final inspection and regulation. You will receive tracking details by email as soon as your parcel is collected.',
        ],
      },
      {
        heading: 'International delivery',
        paragraphs: [
          'We ship to selected destinations in Southeast Asia, Japan, Singapore, Hong Kong and the European Union. International orders are subject to import duties and local taxes, which are the responsibility of the recipient.',
          'For destinations outside Vietnam, please contact us at care@chronoswatches.vn before placing your order so we can confirm service availability and estimate delivery.',
        ],
      },
      {
        heading: 'Boutique collection',
        paragraphs: [
          'You may also collect your order in person at Chronos Saigon or Chronos Hanoi. Select boutique collection at checkout and our team will arrange a private appointment for handover, sizing and a final inspection.',
        ],
      },
    ],
  },
  {
    slug: 'returns',
    title: 'Returns & exchanges',
    eyebrow: 'Client care',
    intro:
      'We want you to love what you wear. If a piece is not right, you may return it within 14 days of delivery in its original condition.',
    sections: [
      {
        heading: '14-day return policy',
        paragraphs: [
          'Returned watches must be unworn, with all protective films and seals intact and all original packaging, manuals and certificates included. Watches that have been sized, engraved or worn outside the home are not eligible for return.',
          'To begin a return, contact care@chronoswatches.vn with your order number. We will arrange a fully insured collection and confirm the next steps.',
        ],
      },
      {
        heading: 'Refunds',
        paragraphs: [
          'Once your return has been inspected and approved, the original payment method will be refunded within 5–10 business days. Bank processing times may vary. Shipping charges, where applicable, are non-refundable.',
        ],
      },
      {
        heading: 'Exchanges',
        paragraphs: [
          'If you would like to exchange a piece for another reference or size, our client care team will reserve the replacement and arrange collection of the original. Price differences will be settled before dispatch.',
        ],
      },
    ],
  },
  {
    slug: 'warranty',
    title: 'International warranty',
    eyebrow: 'The Chronos promise',
    intro:
      'Every timepiece purchased from Chronos WATCHES is covered by a five-year international mechanical warranty and a lifetime of considered aftercare.',
    sections: [
      {
        heading: 'Five-year coverage',
        paragraphs: [
          'Our warranty covers manufacturing defects in the movement, case and bracelet for five years from the date of purchase. It does not cover normal wear, accidental damage, water damage from improper use, or work carried out by an unauthorised watchmaker.',
          'Each watch is accompanied by a numbered certificate of authenticity and a service booklet. Please retain these documents; they are required for any warranty claim.',
        ],
      },
      {
        heading: 'Servicing',
        paragraphs: [
          'We recommend a mechanical service every 5–7 years, depending on wear and environment. Our watchmakers regulate each movement, replace gaskets and pressure-test water resistance. A service estimate is provided before any work begins.',
          'To arrange a service, contact us at care@chronoswatches.vn or visit either boutique with your watch and certificate.',
        ],
      },
      {
        heading: 'Authenticity',
        paragraphs: [
          'Every piece we sell is sourced directly from its maison or an authorised partner and is inspected by our in-house watchmakers before sale. We do not sell pre-owned or consignment pieces unless explicitly described as such.',
        ],
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy policy',
    eyebrow: 'Legal',
    intro:
      'Your privacy matters. This policy explains what we collect, why we collect it, and how you can ask us to remove it.',
    sections: [
      {
        heading: 'What we collect',
        paragraphs: [
          'When you place an order or create an account, we collect your name, email address, delivery address and phone number. We use this information to process orders, provide aftercare and keep you informed about your purchase.',
          'With your consent, we also collect your email address for the Chronos letter. You can unsubscribe at any time using the link in any email or by contacting us directly.',
        ],
      },
      {
        heading: 'How we use it',
        paragraphs: [
          'We never sell your personal information. We share only the details necessary to fulfil your order — for example, your delivery address with our insured courier. Payment information is processed by our payment partners and is not stored on our servers.',
          'This demonstration storefront stores account, bag and order information locally in your browser. No information entered here is transmitted to a server.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'You may request access to, correction of, or deletion of your personal data by writing to privacy@chronoswatches.vn. We will respond within 30 days. You can also clear locally stored account and shopping data at any time through your browser settings.',
        ],
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of sale',
    eyebrow: 'Legal',
    intro:
      'These terms apply to purchases made through chronoswatches.vn. By placing an order, you agree to the terms set out below.',
    sections: [
      {
        heading: 'Orders and pricing',
        paragraphs: [
          'All prices are listed in Vietnamese đồng (VND) and include VAT where applicable. We reserve the right to correct errors in pricing or availability. If a correction affects your order, we will contact you before dispatch and offer a full refund.',
          'An order is accepted when we send a written confirmation and receive cleared payment or confirmed payment on delivery arrangements. We may decline an order if stock is unavailable, payment cannot be verified, or delivery cannot be made to the address provided.',
        ],
      },
      {
        heading: 'Payment',
        paragraphs: [
          'We accept payment on delivery within Vietnam and bank transfer for both domestic and international orders. Bank transfer details are provided at checkout. Watches are dispatched only after funds have cleared.',
          'This is a demonstration storefront; no real payment is taken and no goods are shipped.',
        ],
      },
      {
        heading: 'Liability and governing law',
        paragraphs: [
          'Our liability is limited to the value of the goods purchased. Nothing in these terms limits liability that cannot be excluded by law. These terms are governed by the laws of Vietnam, and any dispute will be subject to the exclusive jurisdiction of the courts of Ho Chi Minh City.',
        ],
      },
    ],
  },
]

export function getInfoPage(slug: string): InfoPageContent | undefined {
  return infoPages.find((page) => page.slug === slug)
}
