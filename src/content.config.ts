import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

export const CONTINENTS = {
  europe: 'Europe',
  asia: 'Asia',
  africa: 'Africa',
  'north-america': 'North America',
  'south-america': 'South America',
  oceania: 'Oceania',
  antarctica: 'Antarctica',
} as const;

export const THEMES = {
  castle: 'Castle',
  island: 'Island',
  nature: 'Nature',
  mountain: 'Mountain',
  coast: 'Coast',
  desert: 'Desert',
  wildlife: 'Wildlife',
  town: 'Town',
  city: 'City',
  religious: 'Religious site',
  landmark: 'Landmark',
} as const;

export type ContinentKey = keyof typeof CONTINENTS;
export type ThemeKey = keyof typeof THEMES;

const continentEnum = z.enum(Object.keys(CONTINENTS) as [ContinentKey, ...ContinentKey[]]);
const themeEnum = z.enum(Object.keys(THEMES) as [ThemeKey, ...ThemeKey[]]);

const credit = z.object({
  photographer: z.string(),
  url: z.url(),
  source: z.enum(['Unsplash', 'Pexels', 'Own photo', 'Placeholder']),
});

/**
 * Places live in src/content/places/ — one Markdown file per place.
 * Files whose name starts with "_" (like _example.md) are ignored.
 * See src/content/places/_example.md for a commented template.
 */
const destinations = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/places' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      country: z.string(),
      continent: continentEnum,
      themes: z.array(themeEnum).default([]),
      excerpt: z.string().max(200),
      /** Path relative to this file, e.g. ../../assets/images/places/kyoto.jpg */
      image: image().optional(),
      imageAlt: z.string().optional(),
      imageCredit: credit.optional(),
      /** Fallback gradient shown when no image is set. */
      gradient: z.tuple([z.string(), z.string()]).default(['#2a4660', '#8a6249']),
      coordinates: z.object({ lat: z.number(), lng: z.number() }),
      bestTime: z.object({ months: z.string(), note: z.string().optional() }).optional(),
      highlights: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
      featured: z.boolean().default(false),
      /** Date this place was posted on Instagram (newest appear first on the home page). */
      posted: z.coerce.date().optional(),
      /** Link to the Instagram reel about this place. */
      instagram: z.url().optional(),
    }),
});

const markets = defineCollection({
  loader: file('src/content/christmas-markets.json'),
  schema: z.object({
    rank: z.number().int().min(1),
    city: z.string(),
    country: z.string(),
    market: z.string(),
    season: z.string(),
    description: z.string(),
    mustTry: z.string(),
    coordinates: z.object({ lat: z.number(), lng: z.number() }),
  }),
});

export const collections = { destinations, markets };
