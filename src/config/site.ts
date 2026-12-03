export const SITE = {
  name: 'Discoverie',
  tagline: 'Travel made easy.',
  description:
    'Discoverie is a travel brand and boutique travel agency: a new destination from somewhere in the world every day, and curated itineraries made around you.',
  email: 'discoverie.travel@gmail.com',
  instagram: {
    handle: '@discoverie_travel',
    url: 'https://www.instagram.com/discoverie_travel/',
    /** Opens a direct-message conversation with the account. */
    dm: 'https://ig.me/m/discoverie_travel',
  },
  /** Pre-filled email for itinerary requests. */
  itineraryEmail: 'mailto:discoverie.travel@gmail.com?subject=Itinerary%20request',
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
