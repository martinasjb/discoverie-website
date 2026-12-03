/**
 * Build-time Open Graph images (1200×630) rendered with satori → sharp.
 * One per place, plus "default", "itineraries", "guides" and "christmas-markets".
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { SITE } from '../../config/site';

const root = process.cwd();
const font = (p: string) => readFile(path.join(root, 'node_modules', p));

type Card = { eyebrow: string; title: string; subtitle: string; photo?: string };

export const getStaticPaths = (async () => {
  const destinations = await getCollection('destinations');
  const img = (rel: string) => path.join(root, 'src/assets/images', rel);
  const paths: { params: { slug: string }; props: Card }[] = [
    { params: { slug: 'default' }, props: { eyebrow: 'Discoverie · Est. on Instagram', title: SITE.tagline, subtitle: 'A new destination every day, and travel planning made around you.', photo: img('hero-hallstatt.jpg') } },
    { params: { slug: 'itineraries' }, props: { eyebrow: 'Curated itineraries', title: 'Your trip, planned around you', subtitle: 'Tell us where and when, and we’ll plan a day-by-day itinerary made for you.', photo: img('destinations/lauterbrunnen.jpg') } },
    { params: { slug: 'guides' }, props: { eyebrow: 'Discoverie guides', title: 'Guides for your next trip', subtitle: 'Seasonal round-ups, rankings and the practical details.', photo: img('destinations/naxos.jpg') } },
    { params: { slug: 'christmas-markets' }, props: { eyebrow: 'The Discoverie guide', title: 'The 20 best Christmas markets in Europe', subtitle: 'From Colmar to Barcelona, ranked', photo: img('christmas-market-munich.jpg') } },
  ];
  const reserved = new Set(paths.map((p) => p.params.slug));
  for (const d of destinations) {
    if (reserved.has(d.id)) throw new Error(`A place can't be called "${d.id}.md": that name is used by a share image. Rename the file.`);
    // Resolve the photo from the `image:` path in the entry's own Markdown file.
    let photo: string | undefined;
    if (d.filePath) {
      const md = await readFile(path.join(root, d.filePath), 'utf8');
      const rel = md.match(/^image:\s*['"]?([^'"\r\n]+)['"]?\s*$/m)?.[1];
      if (rel) photo = path.resolve(path.dirname(path.join(root, d.filePath)), rel);
    }
    paths.push({
      params: { slug: d.id },
      props: { eyebrow: d.data.country, title: d.data.name, subtitle: d.data.excerpt, photo },
    });
  }
  return paths;
}) satisfies GetStaticPaths;

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export const GET: APIRoute = async ({ props }) => {
  const { eyebrow, title, subtitle, photo } = props as Card;
  const [display, sans, sansMed, wordmark] = await Promise.all([
    font('@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff'),
    font('@fontsource/poppins/files/poppins-latin-400-normal.woff'),
    font('@fontsource/poppins/files/poppins-latin-500-normal.woff'),
    readFile(path.join(root, 'public/logo-wordmark.svg')),
  ]);
  const logoUri = `data:image/svg+xml;base64,${wordmark.toString('base64')}`;

  let photoUri: string | undefined;
  try {
    if (photo) {
      const buf = await sharp(photo).resize(560, 630, { fit: 'cover' }).jpeg({ quality: 78 }).toBuffer();
      photoUri = `data:image/jpeg;base64,${buf.toString('base64')}`;
    }
  } catch { photoUri = undefined; }

  // Brand colours from the Instagram badge: navy wordmark, brown ring, warm white.
  const NAVY = '#1c344c', BROWN = '#8a6249', CREAM = '#faf6f1';
  const caps = title.length <= 28; // short place names get the Instagram-style spaced capitals

  const svg = await satori(
    h('div', { display: 'flex', width: '100%', height: '100%', background: CREAM, color: NAVY, fontFamily: 'Poppins' }, [
      h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: photoUri ? 640 : 1200, padding: '56px 60px', borderLeft: `10px solid ${BROWN}` }, [
        { type: 'img', props: { src: logoUri, width: 200, height: 42, style: { display: 'flex' } } },
        h('div', { display: 'flex', flexDirection: 'column' }, [
          h('div', { fontSize: 19, fontWeight: 500, letterSpacing: 5, textTransform: 'uppercase', color: BROWN, marginBottom: 14 }, eyebrow),
          h('div', {
            fontFamily: 'Cormorant Garamond',
            fontSize: caps ? (title.length > 16 ? 64 : 78) : (title.length > 30 ? 60 : 72),
            lineHeight: 1.02,
            ...(caps ? { textTransform: 'uppercase', letterSpacing: 3 } : {}),
          }, title),
          h('div', { fontSize: 21, lineHeight: 1.5, color: '#4d5b69', marginTop: 22 }, subtitle.length > 120 ? subtitle.slice(0, 117) + '…' : subtitle),
        ]),
        h('div', { fontSize: 18, fontWeight: 500, color: BROWN }, SITE.instagram.handle),
      ]),
      ...(photoUri ? [{ type: 'img', props: { src: photoUri, width: 560, height: 630, style: { objectFit: 'cover' } } }] : []),
    ]) as never,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Cormorant Garamond', data: display, weight: 500, style: 'normal' },
        { name: 'Poppins', data: sans, weight: 400, style: 'normal' },
        { name: 'Poppins', data: sansMed, weight: 500, style: 'normal' },
      ],
    },
  );

  const png = await sharp(Buffer.from(svg)).png({ palette: true, quality: 90, compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
