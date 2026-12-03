---
# ─────────────────────────────────────────────────────────────────────────────
#  HOW TO ADD A PLACE TO DISCOVERIE
#
#  This file is a template. It is NOT shown on the website, because its name
#  starts with "_" (any file in this folder starting with "_" is ignored).
#
#  1. Copy this file in the same folder (src/content/places/) and rename the
#     copy without the underscore, e.g. "kyoto.md".
#     The file name becomes the page address: /destinations/kyoto/
#     Use lowercase letters, numbers and hyphens only (e.g. "lake-bled.md").
#  2. Put the photo in src/assets/images/places/ (e.g. kyoto.jpg).
#     A landscape or portrait JPG around 2000 px wide is ideal.
#  3. Fill in the fields below. Lines starting with "#" are comments and are
#     ignored, so you can delete them in your copy or leave them in.
#  4. Write the story of the place under the second "---" line at the bottom.
#  5. Save, check it with "npm run dev", then commit and push.
#
#  The place then appears automatically in: Destinations (grid + map +
#  filters), "Latest destinations" on the home page, its own page, the
#  sitemap, and it gets its own share image.
# ─────────────────────────────────────────────────────────────────────────────

# REQUIRED ── The name of the place, as you want it shown in big letters.
name: Kyoto

# REQUIRED ── The country. Write it the same way every time ("Japan", not
# "japan" or "JP"): the Country filter on the Destinations page is built
# from these values.
country: Japan

# REQUIRED ── One of exactly these seven values:
#   europe | asia | africa | north-america | south-america | oceania | antarctica
continent: asia

# OPTIONAL ── Tags shown under the photo. Choose any of:
#   castle | island | nature | mountain | coast | desert | wildlife |
#   town | city | religious | landmark
# Leave the line out if you don't want tags.
themes: [city, religious]

# REQUIRED ── One or two sentences shown on the card and at the top of the
# page. Maximum 200 characters.
excerpt: Temples, tea houses and lantern-lit lanes — Japan's old imperial capital still moves at its own gentle pace.

# OPTIONAL (but recommended) ── The photo. The path starts with ../../ because
# it is relative to this file. Without a photo, a colour gradient is shown.
image: ../../assets/images/places/kyoto.jpg

# OPTIONAL ── A short description of the photo, for people using screen
# readers. If left out, "<name>, <country>" is used.
imageAlt: Wooden temple buildings among red maple trees in Kyoto

# OPTIONAL ── Credit for the photo. "source" must be one of:
#   Unsplash | Pexels | Own photo | Placeholder
# For your own photo you can leave this out, or use:
#   imageCredit: { photographer: Discoverie, url: 'https://www.instagram.com/discoverie_travel/', source: Own photo }
imageCredit: { photographer: Jane Doe, url: 'https://unsplash.com/photos/xxxx', source: Unsplash }

# REQUIRED ── Where the pin goes on the map. Easiest way: in Google Maps,
# right-click the place and click the numbers at the top of the menu to copy
# them. The first number is lat, the second is lng.
coordinates: { lat: 35.0116, lng: 135.7681 }

# OPTIONAL ── The day the reel was posted on Instagram (YYYY-MM-DD).
# The newest places appear first in "Latest destinations" on the home page.
posted: 2026-12-03

# OPTIONAL ── Link to the Instagram reel. Adds a "Watch the reel" button.
# In the Instagram app: tap ··· on the reel → Copy link.
instagram: https://www.instagram.com/reel/XXXXXXXXXXX/

# OPTIONAL ── When to go. Leave the whole block out to hide it.
# "note" is optional too.
bestTime:
  months: March – May, October – November
  note: Cherry blossom in spring and red maples in autumn. Early mornings beat the crowds at the famous temples.

# OPTIONAL ── "Things to see". Add as many as you like, or leave the whole
# block out to hide that section.
highlights:
  - title: Fushimi Inari
    text: Thousands of vermilion torii gates winding up a forested mountain.
  - title: Gion
    text: Wooden machiya houses and tea houses in the old geisha district.

# OPTIONAL ── true = also show this place in "Featured destinations" on the
# home page. Leave out (or false) otherwise.
featured: false
---

Write the story of the place here, in plain paragraphs. Leave an empty line
between paragraphs. This text appears on the place's own page.

You can use **bold**, *italic* and [links](https://example.com).
