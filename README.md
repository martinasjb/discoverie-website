# Discoverie

The website for Discoverie: *Travel made easy.* Built with Astro, Tailwind CSS and typed content collections. It deploys to GitHub Pages automatically on every push to `main`.

## Run locally

Requires Node 22.12 or newer.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Add a place

1. Put a photo in `src/assets/images/places/`, for example `kyoto.jpg`.
2. Copy `src/content/places/_example.md` to a new file in the same folder without the underscore, for example `src/content/places/kyoto.md`. The file name becomes the URL, `/destinations/kyoto/`.
3. Fill in the fields. Every field is explained in the template's comments. Required: `name`, `country`, `continent`, `excerpt`, `coordinates`. Optional: `themes`, `image`, `imageAlt`, `imageCredit`, `posted`, `instagram`, `bestTime`, `highlights`, `featured`.
4. Commit and push. The place then appears in the Destinations grid, map and filters, in "Latest destinations" on the home page (newest `posted` date first) and in the sitemap, and it gets its own OG image.

Files in `src/content/places/` whose name starts with `_` are ignored. If you leave out `image`, the page shows a gradient placeholder instead. Page-level photos (the hero, Christmas markets and Coming Soon images) are set in `src/config/images.ts`.

## Add a guide

Create the page in `src/pages/guides/<slug>.astro`, then add a card for it in `src/config/guides.ts`.

## Config

- Email, Instagram and the "coming soon" features are in `src/config/site.ts`. The contact email is set there too.
- Christmas markets are in `src/content/christmas-markets.json`; the guide is at `/guides/christmas-markets/`.
- Old URLs `/map/` and `/christmas-markets/` redirect to `/destinations/?view=map` and `/guides/christmas-markets/`.
- Not-yet-live features link to `/coming-soon/?feature=<key>`.
