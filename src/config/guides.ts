/**
 * Travel guides listed on /guides/. To add a guide: create its page in
 * src/pages/guides/<slug>.astro, then add an entry here (newest first).
 */
import type { ImageMetadata } from 'astro';
import { PAGE_IMAGES } from './images';

export interface Guide {
  href: string;
  eyebrow: string;
  title: string;
  excerpt: string;
  image: ImageMetadata;
  imageAlt: string;
}

export const GUIDES: Guide[] = [
  {
    href: '/guides/christmas-markets/',
    eyebrow: 'Seasonal guide · Winter',
    title: 'The 20 best Christmas markets in Europe',
    excerpt: 'Mulled wine, gingerbread and old towns lit up for the season — ranked, from fairy-tale Alsace to the shores of the Mediterranean.',
    image: PAGE_IMAGES.christmas.src,
    imageAlt: PAGE_IMAGES.christmas.alt,
  },
];
