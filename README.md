# Discoverie

The website for Discoverie: *Discover Europe, one place at a time.* Built with Astro, Tailwind CSS and typed content collections. It deploys to GitHub Pages automatically on every push to `main`.

## Run locally

Requires Node 22.12 or newer.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Add a destination

1. Put a photo in `src/assets/images/destinations/`, for example `hallstatt.jpg`.
2. Create `src/content/destinations/hallstatt.md`. The file name becomes the URL, `/destinations/hallstatt/`.

```markdown
---
name: Hallstatt
country: Austria
region: central            # northern | western | central | southern | southeastern
themes: [town, nature]     # castle | island | nature | town | city | religious | coast | landmark
excerpt: A lakeside village beneath the Dachstein mountains. (max 200 chars)
image: ../../assets/images/destinations/hallstatt.jpg
imageAlt: Hallstatt's church spire and houses reflected in the lake
imageCredit: { photographer: Jane Doe, url: 'https://unsplash.com/photos/xxxx', source: Unsplash }
coordinates: { lat: 47.5622, lng: 13.6493 }
bestTime:
  months: May – June, September
  note: Arrive early or stay overnight to miss the day-trip crowds.
highlights:
  - title: Skywalk
    text: A viewing platform 360 m above the village.
  - title: Salt mine
    text: One of the oldest salt mines in the world.
featured: false            # true = show on the home page
dailyEurope: 2026-12-02    # optional; the 7 most recent appear in "This week's Daily Europe"
---

Your story goes here, in plain Markdown paragraphs.
```

3. Commit and push. The new destination then appears in the grid, the filters, the map, "More in this region" and the sitemap, and it gets its own OG image.

If you leave out `image`, the page shows a gradient placeholder instead. To swap any photo, replace the file and update its credit. Page-level photos (the hero, Christmas markets and Coming Soon images) are set in `src/config/images.ts`.

## Config

- Email, Instagram and the "coming soon" features are in `src/config/site.ts`. The email is a placeholder; replace it.
- Christmas markets are in `src/content/christmas-markets.json`.
- Not-yet-live features link to `/coming-soon/?feature=<key>`.
