/**
 * Page-level photography (destination photos live in each destination's Markdown file).
 * To swap a photo: drop your file in src/assets/images/ and change the import below,
 * then update the credit and IMAGES.md.
 */
import hero from '../assets/images/hero-hallstatt.jpg';
import christmas from '../assets/images/christmas-market-munich.jpg';
import comingSoon from '../assets/images/coming-soon-malta.jpg';

export const PAGE_IMAGES = {
  hero: {
    src: hero,
    alt: 'The lakeside village of Hallstatt in Austria beneath steep forested mountains',
    credit: { photographer: 'Martin Katler', url: 'https://unsplash.com/photos/LTcUvlp9AIY', source: 'Unsplash', place: 'Hallstatt, Austria' },
  },
  christmas: {
    src: christmas,
    alt: 'Crowds wandering between glowing stalls at a European Christmas market at night',
    credit: { photographer: 'Jahanzeb Ahsan', url: 'https://unsplash.com/photos/ZseiLBRnP-k', source: 'Unsplash', place: 'Munich, Germany' },
  },
  comingSoon: {
    src: comingSoon,
    alt: 'A sunlit historic street with ornate stone buildings under a blue sky',
    credit: { photographer: 'Andrea Giardini', url: 'https://unsplash.com/photos/n26IY46ODoc', source: 'Unsplash', place: 'Malta' },
  },
} as const;
