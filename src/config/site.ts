export const SITE = {
  name: 'Discoverie',
  tagline: 'Discover Europe, one place at a time.',
  description:
    'Discoverie is a European travel brand and boutique travel agency. From our Daily Europe series to hand-picked destinations — discover the Europe beyond the obvious.',
  // TODO: replace with your real inbox once the domain is set up.
  email: 'hello@discoverie.com',
  instagram: {
    handle: '@discoverie_travel',
    url: 'https://www.instagram.com/discoverie_travel/',
  },
  locale: 'en_GB',
} as const;

/** Features that are not live yet — every one routes to /coming-soon?feature=<key>. */
export const COMING_SOON = {
  'book-with-us': { title: 'Booking with Discoverie is coming soon', label: 'Book with us' },
  'tailor-made': { title: 'Tailor-made trips are coming soon', label: 'Tailor-made trips' },
  packages: { title: 'Packages & tours are coming soon', label: 'Packages & tours' },
  pricing: { title: 'Pricing is coming soon', label: 'Pricing' },
  account: { title: 'Discoverie accounts are coming soon', label: 'Sign in' },
  insurance: { title: 'Travel insurance is coming soon', label: 'Travel insurance' },
  'gift-cards': { title: 'Gift cards are coming soon', label: 'Gift cards' },
} as const;

export type ComingSoonKey = keyof typeof COMING_SOON;
