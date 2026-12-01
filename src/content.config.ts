import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

export const REGIONS = {
  northern: 'Northern Europe',
  western: 'Western Europe',
  central: 'Central Europe',
  southern: 'Southern Europe',
  southeastern: 'Southeastern Europe',
} as const;

export const THEMES = {
  castle: 'Castle',
  island: 'Island',
  nature: 'Nature',
  town: 'Town',
  city: 'City',
  religious: 'Religious site',
  coast: 'Coast',
  landmark: 'Landmark',
} as const;

export type RegionKey = keyof typeof REGIONS;
export type ThemeKey = keyof typeof THEMES;

const regionEnum = z.enum(Object.keys(REGIONS) as [RegionKey, ...RegionKey[]]);
const themeEnum = z.enum(Object.keys(THEMES) as [ThemeKey, ...ThemeKey[]]);

const credit = z.object({
  photographer: z.string(),
  url: z.string().url(),
  source: z.enum(['Unsplash', 'Pexels', 'Own photo', 'Placeholder']),
});

const destinations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/destinations' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      country: z.string(),
      region: regionEnum,
      themes: z.array(themeEnum).min(1),
      excerpt: z.string().max(200),
      /** Path relative to this file, e.g. ../../assets/images/destinations/eltz-castle.jpg */
      image: image().optional(),
      imageAlt: z.string(),
      imageCredit: credit.optional(),
      /** Fallback gradient shown when no image is set. */
      gradient: z.tuple([z.string(), z.string()]).default(['#1d2840', '#b4532a']),
      coordinates: z.object({ lat: z.number(), lng: z.number() }),
      bestTime: z.object({ months: z.string(), note: z.string() }),
      highlights: z.array(z.object({ title: z.string(), text: z.string() })).min(2),
      featured: z.boolean().default(false),
      /** Date this place appeared in the Daily Europe series (sets order of the weekly strip). */
      dailyEurope: z.coerce.date().optional(),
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
