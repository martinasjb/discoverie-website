// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// SITE and BASE_PATH are injected by the GitHub Pages workflow
// (actions/configure-pages outputs), so links work on
// https://<user>.github.io/discoverie-website/ and on a custom domain alike.
const site = process.env.SITE || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/coming-soon') &&
        // Redirect pages (old URLs)
        !['/map/', '/christmas-markets/'].some((p) => new URL(page).pathname === `${base.replace(/\/$/, '')}${p}`),
    }),
  ],
});
