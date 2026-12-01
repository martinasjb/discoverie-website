/**
 * Build-time Open Graph images (1200×630) rendered with satori → sharp.
 * One per destination, plus "default" and "christmas-markets".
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
    { params: { slug: 'default' }, props: { eyebrow: 'Daily Europe', title: SITE.tagline, subtitle: 'Hidden gems and icons from every corner of Europe', photo: img('hero-hallstatt.jpg') } },
    { params: { slug: 'christmas-markets' }, props: { eyebrow: 'The Discoverie guide', title: 'The 20 best Christmas markets in Europe', subtitle: 'From Colmar to Barcelona, ranked', photo: img('christmas-market-munich.jpg') } },
  ];
  for (const d of destinations) {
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
  const [display, sans] = await Promise.all([
    font('@fontsource/fraunces/files/fraunces-latin-500-normal.woff'),
    font('@fontsource/inter/files/inter-latin-500-normal.woff'),
  ]);

  let photoUri: string | undefined;
  try {
    if (photo) {
      const buf = await sharp(photo).resize(560, 630, { fit: 'cover' }).jpeg({ quality: 78 }).toBuffer();
      photoUri = `data:image/jpeg;base64,${buf.toString('base64')}`;
    }
  } catch { photoUri = undefined; }

  const svg = await satori(
    h('div', { display: 'flex', width: '100%', height: '100%', background: '#121a2c', color: '#f6f0e6', fontFamily: 'Inter' }, [
      h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: photoUri ? 640 : 1200, padding: '56px 60px' }, [
        h('div', { display: 'flex', alignItems: 'center', fontFamily: 'Fraunces', fontSize: 34 }, [
          h('div', { display: 'flex', width: 34, height: 40, border: '5px solid #f6f0e6', borderLeftWidth: 5, borderRadius: '0 20px 20px 0', marginRight: 16, alignItems: 'center', justifyContent: 'center' },
            h('div', { width: 10, height: 10, borderRadius: 10, background: '#e0835a' })),
          'Discoverie',
        ]),
        h('div', { display: 'flex', flexDirection: 'column' }, [
          h('div', { fontSize: 20, letterSpacing: 4, textTransform: 'uppercase', color: '#e0835a', marginBottom: 18 }, eyebrow),
          h('div', { fontFamily: 'Fraunces', fontSize: title.length > 30 ? 56 : 68, lineHeight: 1.05 }, title),
          h('div', { fontSize: 22, lineHeight: 1.45, color: '#c9c2b6', marginTop: 22 }, subtitle.length > 120 ? subtitle.slice(0, 117) + '…' : subtitle),
        ]),
        h('div', { fontSize: 18, color: '#9aa3b5' }, SITE.instagram.handle),
      ]),
      ...(photoUri ? [{ type: 'img', props: { src: photoUri, width: 560, height: 630, style: { objectFit: 'cover' } } }] : []),
    ]) as never,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Fraunces', data: display, weight: 500, style: 'normal' },
        { name: 'Inter', data: sans, weight: 500, style: 'normal' },
      ],
    },
  );

  const png = await sharp(Buffer.from(svg)).png({ palette: true, quality: 90, compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
