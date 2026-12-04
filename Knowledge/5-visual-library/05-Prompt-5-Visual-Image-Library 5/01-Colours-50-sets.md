# Prompt 5 — Visual Image Library: 01 Colours — 50 sets

**FIX 2026-12-03 (Colours only):** all 148 images now have a HEAD-verified Direct image URL, a Licence tag and a downloaded local file in `images/colours/` (148/148 downloaded, 0 failed). 2 images replaced 1-for-1 after visual checks (C-17.2, C-41.1 — see `_FIX-Colours-report.md`); sets/images unchanged: 50 sets, 148 images. (One licence-tag change: C-41.1 moved CC BY-SA 2.0 → CC BY 2.0 with its replacement; see report.) C-25 and C-41 are marked as 2-image sets. Dedupe: Colours keeps all its entries — 17 of its URLs are the KEEP copy in `_FIX-dedupe-map.json`, 0 marked REPLACE. Unsplash re-tried, still blocked, 0 added.

Date: 2026-12-03. Category: Colours (Prompt 4 Cat 1). Research Agent, READ ONLY.

## Totals

- **Sets found: 50 out of 50**
- **Images verified: 148** (each image used in exactly one set; no duplicates)
- By source: {'Pexels': 110, 'Wikimedia Commons': 38}
- Per-subcategory counts (sets / images):
  - 1.1 warm vs cool: 7 sets, 21 images
  - 1.2 hue family: 8 sets, 24 images
  - 1.3 light vs dark: 7 sets, 21 images
  - 1.4 muted vs vivid: 7 sets, 20 images
  - 1.5 accent vs full: 7 sets, 21 images
  - 1.6 harmony: 7 sets, 20 images
  - 1.7 colour & emotion: 7 sets, 21 images

## Method

- **Pexels** (110 images): found with targeted `browser.search` queries (e.g. “pexels blue living room interior photo”). Each result used here is a Pexels photo page that names the photographer (“Photo by X on Pexels”) and shows “License, Free” — that is the Pexels Licence. One page (Curtis Adams, blue sofa, 7601089) was also opened with `browser.open` as a spot-check, which confirmed the photographer, the “Free” licence label and the direct image URL shown in the page’s Images footnote.
- **Wikimedia Commons** (38 images): found with the Commons API (`action=query`, `generator=search`, `prop=imageinfo`, `iiprop=url|extmetadata`). Licence and artist/author are taken from the file’s `extmetadata` (`LicenseShortName`, `Artist`) as returned by the API — no licence or author was guessed. Direct URLs are the API-returned thumbnail/original URLs.
- **Direct image URLs are now listed for all 148 images** (FIX 2026-12-03). Pexels URLs use the `images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg` pattern (one PNG: C-15.3, `pexels-photo-15867424/free-photo-of-furniture-in-minimalist-interior-design.png`, found via the source page's image link) — every one HEAD-checked 2026-12-03 (HTTP 200, image content-type) before listing; no untested guessed URL is listed. Wikimedia URLs are the API-returned thumbnail/original URLs, also HEAD-checked. Every image binary is downloaded to `images/colours/<SET-ID>/<ID>.<ext>` (148 files, 19 MB total) and verified with `file` as image data.
- **FIX 2026-12-03: all 148 image binaries downloaded** to `images/colours/` (see Direct image URL / Local file per entry). No Pinterest, Instagram, Google Images or re-upload sources were used. The generic `image-search` CLI was tested and rejected: it returns random web images from unrelated sites, not the allowed sources.
- **Unsplash: 0 images included.** `unsplash.com` is blocked by policy for `browser.open` in this environment and direct fetches are bot-blocked, so photographer/licence could not be verified per image. Unsplash remains a gap for a follow-up run with browser access.
- Two sets have 2 images instead of 3 (C-25, C-41) — see Gaps. Everything else has 3 images. A few Wikimedia images are historic rooms, paintings or diagrams rather than modern photographs; each is labelled as such in its fit note.
- Prompt 3 rule: 50 sets is a POOL; the default quiz session is 10–15 sets. Do not present 50 sets as one sitting.

## Gaps and honesty notes

- **C-25 (muted vs vivid green) — 2 images:** no third verified vivid-green room was found in the allowed sources in this run; the two images still show the muted-vs-vivid contrast.
- **C-41 (analogous cool) — 2 images:** no third verified blue/green-analogous room was found; the two images still show the blue–green neighbour relationship.
- **Unsplash missing (see Method; re-tried in FIX 2026-12-03):** 0 of 148 images are from Unsplash. Re-tried once per route on 2026-12-03: `unsplash.com/s/photos/interior-design` → 307 Unauthorized redirect; Unsplash search API (`/napi/search/photos`) → 403 Forbidden. Still blocked, 0 added, no Unsplash links/photographers invented. Unsplash additions would be supplementary only and are not in the 50 sets.
- **Colour confidence flags — RESOLVED 2026-12-03 (FIX):** the 4 flagged Wikimedia images were each viewed as downloaded files. KEPT after visual check: Granada apartment (C-28.3 — vivid red/yellow/blue/orange cushions + colourful painting, confirmed vivid multicolour) and Little Holland House (C-47.3 — rich dark wood, fireplace, Arts & Crafts, confirmed luxurious). REPLACED 1-for-1: Amantaka canopy bed (C-17.2 — bright/white, not dark) → Thomas Hart Benton dark bedroom (CC BY-SA 4.0, Ser Amantio di Nicolao, visually confirmed dark); Green Gables living room (C-41.1 — warm pink/peach wallpaper, no blue) → green velvet armchair/sofa (CC BY 2.0, Shixart1985, visually confirmed green). No image in this file still carries a visual-check flag. Full log in `_FIX-Colours-report.md`.
- **Excluded on purpose:** Wikimedia “EFTA…” / FBI files (provenance unclear, appear AI-generated); police evidence photos; any image whose photographer could not be named (several Pexels results with no photographer in the snippet were skipped); Facebook/Instagram results returned by the same searches (forbidden sources).
- **Spare verified images not used** (kept for swaps): Pexels — Claire Rendall, “The Interior of the Living Room of a House” (vibrant art), https://www.pexels.com/photo/the-interior-of-the-living-room-of-a-house-6663037/ ; Đỗ Huy Hoàng, “Interior of a Living Room and Kitchen”, https://www.pexels.com/photo/interior-of-a-living-room-and-kitchen-10847171/ . Wikimedia — “Yellow Drawing Room at Tatton Hall” (David Dixon, CC BY-SA 2.0), “Yellow brick wall” (Roberto Marsicano, CC BY-SA 3.0), “Yellow upholstered armchair in IKEA Torp Uddevalla” (W.carter, CC0).

---

## C-01 — Warm orange vs cool blue sofas [1.1 · warm vs cool]

Contrast: Warm orange sofa against two cool blue-sofa rooms — same room type, opposite temperature.

### C-01.1 — Couch near table in living room

- Source: Pexels
- Source page: https://www.pexels.com/photo/couch-near-table-in-living-room-7031841/
- Direct image URL: https://images.pexels.com/photos/7031841/pexels-photo-7031841.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-01/C-01.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Contemporary living room with an orange sofa — strong warm orange.

### C-01.2 — Blue Sofa On a Spacious Living Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/blue-sofa-on-a-spacious-living-room-7601089/
- Direct image URL: https://images.pexels.com/photos/7601089/pexels-photo-7601089.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-01/C-01.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Curtis Adams
- Why it fits: Spacious living room with a blue sofa, wooden floors, large windows — cool blue, verified by opening the source page.

### C-01.3 — Cozy Living Room with Blue Sofa and Natural Light

- Source: Pexels
- Source page: https://www.pexels.com/photo/cozy-living-room-with-blue-sofa-and-natural-light-34579932/
- Direct image URL: https://images.pexels.com/photos/34579932/pexels-photo-34579932.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-01/C-01.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Taylor Thompson
- Why it fits: Bright living room with a blue sofa in natural light — clear cool-blue example.

---

## C-02 — Warm fireplace room vs cool blue walls [1.1 · warm vs cool]

Contrast: Warm brick fireplace + orange accents vs a blue-walled room vs warm brick + orange sofa.

### C-02.1 — Interior Design of House Living Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/interior-design-of-house-living-room-12700443/
- Direct image URL: https://images.pexels.com/photos/12700443/pexels-photo-12700443.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-02/C-02.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Curtis Adams
- Why it fits: Living room with a warm brick fireplace and orange accents — warm, earthy room.

### C-02.2 — Modern Living Room Interior with Elegant Decor

- Source: Pexels
- Source page: https://www.pexels.com/photo/modern-living-room-interior-with-elegant-decor-35505513/
- Direct image URL: https://images.pexels.com/photos/35505513/pexels-photo-35505513.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-02/C-02.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Peter Vang
- Why it fits: Chic living room with blue walls — blue used wall-to-wall.

### C-02.3 — Photo of a Room with Chairs and a Sofa

- Source: Pexels
- Source page: https://www.pexels.com/photo/photo-of-a-room-with-chairs-and-a-sofa-6969990/
- Direct image URL: https://images.pexels.com/photos/6969990/pexels-photo-6969990.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-02/C-02.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Apartment interior with a brick wall, orange sofa and wooden furniture — warm orange + brick.

---

## C-03 — Warm pink vs cool green bedrooms [1.1 · warm vs cool]

Contrast: Full pink bedroom vs green accent-wall bedroom vs fresh green bedroom.

### C-03.1 — Stylish bedroom with pink furniture and walls

- Source: Pexels
- Source page: https://www.pexels.com/photo/stylish-bedroom-with-pink-furniture-and-walls-7545783/
- Direct image URL: https://images.pexels.com/photos/7545783/pexels-photo-7545783.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-03/C-03.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Stylish bedroom with pink wallpaper and elegant decor — full pink room.

### C-03.2 — Modern Bedroom Interior with Green Accent Wall

- Source: Pexels
- Source page: https://www.pexels.com/photo/modern-bedroom-interior-with-green-accent-wall-36025792/
- Direct image URL: https://images.pexels.com/photos/36025792/pexels-photo-36025792.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-03/C-03.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Image Hunter
- Why it fits: Modern bedroom with a green accent wall — green as a feature wall.

### C-03.3 — Bedroom with Houseplants Design

- Source: Pexels
- Source page: https://www.pexels.com/photo/bedroom-with-houseplants-design-5152695/
- Direct image URL: https://images.pexels.com/photos/5152695/pexels-photo-5152695.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-03/C-03.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Carlos Montelara
- Why it fits: Modern bedroom with green leaf-patterned bedding and houseplants — fresh green bedroom.

---

## C-04 — Warm vs cool living / dining [1.1 · warm vs cool]

Contrast: Warm fireplace living room vs blue-accent dining/living room vs warm orange-sofa room.

### C-04.1 — Sofa near Kitchen Counter

- Source: Pexels
- Source page: https://www.pexels.com/photo/sofa-near-kitchen-counter-7746642/
- Direct image URL: https://images.pexels.com/photos/7746642/pexels-photo-7746642.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-04/C-04.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Warm, cosy living room with a kitchen, fireplace and contemporary design.

### C-04.2 — View of a Connected Dining and Living Room in a House

- Source: Pexels
- Source page: https://www.pexels.com/photo/view-of-a-connected-dining-and-living-room-in-a-house-25568747/
- Direct image URL: https://images.pexels.com/photos/25568747/pexels-photo-25568747.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-04/C-04.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Alexander F Ungerer
- Why it fits: Living/dining room with wooden furniture and blue accents — cool accents in a warm-wood room.

### C-04.3 — Interior of living room with TV

- Source: Pexels
- Source page: https://www.pexels.com/photo/interior-of-living-room-with-tv-6284238/
- Direct image URL: https://images.pexels.com/photos/6284238/pexels-photo-6284238.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-04/C-04.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Living room with an orange sofa and TV — warm orange seating.

---

## C-05 — Terracotta warm vs blue velvet cool [1.1 · warm vs cool]

Contrast: Warm earth/terracotta room and a whole orange room vs saturated blue velvet sofas.

### C-05.1 — Modern Minimalist Living Room with Earth Tones

- Source: Pexels
- Source page: https://www.pexels.com/photo/modern-minimalist-living-room-with-earth-tones-32631105/
- Direct image URL: https://images.pexels.com/photos/32631105/pexels-photo-32631105.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-05/C-05.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Pușcaș Adryan
- Why it fits: Minimalist living room in warm earth tones / terracotta — warm neutral palette.

### C-05.2 — Orange living room at Winchester Mystery House.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AOrange_living_room_at_Winchester_Mystery_House.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Orange_living_room_at_Winchester_Mystery_House.jpg/960px-Orange_living_room_at_Winchester_Mystery_House.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-05/C-05.2.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: Sgerbic
- Why it fits: Orange living room at the Winchester Mystery House — a whole room in orange.

### C-05.3 — Velvet Sofas in the Living Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/velvet-sofas-in-the-living-room-11258258/
- Direct image URL: https://images.pexels.com/photos/11258258/pexels-photo-11258258.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-05/C-05.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Gustavo Galeano Maz
- Why it fits: Living room with blue velvet sofas — saturated, luxurious blue.

---

## C-06 — Red warm vs blue cool — incl. both in one frame [1.1 · warm vs cool]

Contrast: Red sofa and blue curtains, plus one bedroom where red and blue face each other.

### C-06.1 — Cozy sofa with wooden furniture placed near window in apartment

- Source: Pexels
- Source page: https://www.pexels.com/photo/cozy-sofa-with-wooden-furniture-placed-near-window-in-apartment-6681824/
- Direct image URL: https://images.pexels.com/photos/6681824/pexels-photo-6681824.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-06/C-06.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Fabio Lange
- Why it fits: Spacious living room with a red sofa and city view — full red sofa.

### C-06.2 — Living Room Interior Design with Blue Curtains

- Source: Pexels
- Source page: https://www.pexels.com/photo/living-room-interior-design-with-blue-curtains-6510943/
- Direct image URL: https://images.pexels.com/photos/6510943/pexels-photo-6510943.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-06/C-06.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Curtis Adams
- Why it fits: Bright living room with blue curtains — blue in soft furnishings.

### C-06.3 — Red Steel Bed Frame Beside Blue Concrete Wall

- Source: Pexels
- Source page: https://www.pexels.com/photo/red-steel-bed-frame-beside-blue-concrete-wall-14737156/
- Direct image URL: https://images.pexels.com/photos/14737156/pexels-photo-14737156.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-06/C-06.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Antonio Lorenzana Bermejo
- Why it fits: Bedroom with a red wrought-iron headboard against a blue wall — red vs blue in one frame.

---

## C-07 — Yellow warm vs green cool [1.1 · warm vs cool]

Contrast: Yellow couch and yellow sofa rooms vs a saturated green velvet sofa room.

### C-07.1 — Cozy Living Room with Yellow Couch

- Source: Pexels
- Source page: https://www.pexels.com/photo/cozy-living-room-with-yellow-couch-6970062/
- Direct image URL: https://images.pexels.com/photos/6970062/pexels-photo-6970062.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-07/C-07.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Bright modern living room with a cosy yellow sofa — strong yellow sofa.

### C-07.2 — Green Sofa in the Living Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/green-sofa-in-the-living-room-6580413/
- Direct image URL: https://images.pexels.com/photos/6580413/pexels-photo-6580413.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-07/C-07.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Stylish living room with a green velvet sofa and abstract art — saturated green velvet.

### C-07.3 — Cozy living room setting with a yellow sofa and a coffee table adorned with cups and a flower pot.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3ACozy_living_room_setting_with_a_yellow_sofa_and_a_coffee_table_adorned_with_cups_and_a_flower_pot.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Cozy_living_room_setting_with_a_yellow_sofa_and_a_coffee_table_adorned_with_cups_and_a_flower_pot.jpg/960px-Cozy_living_room_setting_with_a_yellow_sofa_and_a_coffee_table_adorned_with_cups_and_a_flower_pot.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-07/C-07.3.jpg
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Shixart1985
- Why it fits: Warm living room with a yellow sofa, coffee table, cups and a flower pot — cheerful yellow sofa.

---

## C-08 — Blue family — three blues [1.2 · hue family]

Contrast: Three blue-dominant rooms: contemporary blue accents, blue + beige, ornate historic blue.

### C-08.1 — Contemporary Living Room Interior Design

- Source: Pexels
- Source page: https://www.pexels.com/photo/contemporary-living-room-interior-design-7546557/
- Direct image URL: https://images.pexels.com/photos/7546557/pexels-photo-7546557.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-08/C-08.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Contemporary living room with modern furniture and blue accents.

### C-08.2 — Modern Living Room with Blue and Beige Furniture

- Source: Pexels
- Source page: https://www.pexels.com/photo/modern-living-room-with-blue-and-beige-furniture-33349417/
- Direct image URL: https://images.pexels.com/photos/33349417/pexels-photo-33349417.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-08/C-08.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Atul Mohan
- Why it fits: Blue and beige sofas together — blue balanced against a neutral.

### C-08.3 — 4490. Derzhavin Palace. Blue Living Room.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3A4490._Derzhavin_Palace._Blue_Living_Room.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/4490._Derzhavin_Palace._Blue_Living_Room.jpg/960px-4490._Derzhavin_Palace._Blue_Living_Room.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-08/C-08.3.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: GAlexandrova
- Why it fits: Blue living room, Derzhavin Palace — ornate historic blue room.

---

## C-09 — Green family — three greens [1.2 · hue family]

Contrast: Three green-sofa living rooms in different greens and styles.

### C-09.1 — Green Sofa in a Living Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/green-sofa-in-a-living-room-11076073/
- Direct image URL: https://images.pexels.com/photos/11076073/pexels-photo-11076073.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-09/C-09.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Bilal Mansuri
- Why it fits: Bright living room with a green sofa and wooden blinds — clear green sofa.

### C-09.2 — A Cozy Living Room with Green Couch

- Source: Pexels
- Source page: https://www.pexels.com/photo/a-cozy-living-room-with-green-couch-12474787/
- Direct image URL: https://images.pexels.com/photos/12474787/pexels-photo-12474787.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-09/C-09.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Andrea Davis
- Why it fits: Stylish living room with a green sofa and rattan table — relaxed green room.

### C-09.3 — Couch and Painting in Living Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/couch-and-painting-in-living-room-27456527/
- Direct image URL: https://images.pexels.com/photos/27456527/pexels-photo-27456527.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-09/C-09.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Miguel González
- Why it fits: Stylish living room with a green couch and artistic decor — green seating.

---

## C-10 — Red family — three reds [1.2 · hue family]

Contrast: Three red-chair rooms: Moroccan luxe, vintage hotel, bright living room.

### C-10.1 — Luxurious Traditional Moroccan Living Room Interior

- Source: Pexels
- Source page: https://www.pexels.com/photo/luxurious-traditional-moroccan-living-room-interior-36218794/
- Direct image URL: https://images.pexels.com/photos/36218794/pexels-photo-36218794.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-10/C-10.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Yassine Oukhadjou
- Why it fits: Ornate living room with plush red chairs and marble — deep red, luxurious room.

### C-10.2 — Vintage interior of cozy room in hotel

- Source: Pexels
- Source page: https://www.pexels.com/photo/vintage-interior-of-cozy-room-in-hotel-4906520/
- Direct image URL: https://images.pexels.com/photos/4906520/pexels-photo-4906520.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-10/C-10.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Maria Orlova
- Why it fits: Elegant vintage living room with ornate black cabinets and red armchairs — red armchairs.

### C-10.3 — Living Room with Natural Light from the Window

- Source: Pexels
- Source page: https://www.pexels.com/photo/living-room-with-natural-light-from-the-window-6303120/
- Direct image URL: https://images.pexels.com/photos/6303120/pexels-photo-6303120.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-10/C-10.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Get Lost Mike
- Why it fits: Warm living room with red chairs and patterned cushions — red chairs.

---

## C-11 — Yellow family — three yellows [1.2 · hue family]

Contrast: Yellow walls, a yellow couch in a tiny room, and a bright yellow-sofa room.

### C-11.1 — Spacious Modern Living and Dining Room Interior

- Source: Pexels
- Source page: https://www.pexels.com/photo/spacious-modern-living-and-dining-room-interior-31602324/
- Direct image URL: https://images.pexels.com/photos/31602324/pexels-photo-31602324.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-11/C-11.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: JAELEN KEMPSON
- Why it fits: Open-concept living/dining room with yellow walls — full yellow walls.

### C-11.2 — Tiny Living Room Design with Yellow Sofa

- Source: Pexels
- Source page: https://www.pexels.com/photo/tiny-living-room-design-with-yellow-sofa-12329420/
- Direct image URL: https://images.pexels.com/photos/12329420/pexels-photo-12329420.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-11/C-11.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Melike B
- Why it fits: Cosy tiny living room with a yellow couch — yellow sofa in a small room.

### C-11.3 — Interior of stylish living room

- Source: Pexels
- Source page: https://www.pexels.com/photo/interior-of-stylish-living-room-5570229/
- Direct image URL: https://images.pexels.com/photos/5570229/pexels-photo-5570229.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-11/C-11.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Jonathan Borba
- Why it fits: Brightly lit living room with a yellow sofa and stairs — yellow sofa, bright room.

---

## C-12 — Pink family — three pinks [1.2 · hue family]

Contrast: Pink velvet accents, soft pink curtains, and a beige + pink bedroom.

### C-12.1 — Interior of light elegant bedroom

- Source: Pexels
- Source page: https://www.pexels.com/photo/interior-of-light-elegant-bedroom-6207819/
- Direct image URL: https://images.pexels.com/photos/6207819/pexels-photo-6207819.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-12/C-12.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Elegant bedroom with pink velvet accents and soft lighting — pink as an accent.

### C-12.2 — Elegant Interior with Pink Curtains and Desk

- Source: Pexels
- Source page: https://www.pexels.com/photo/elegant-interior-with-pink-curtains-and-desk-36881833/
- Direct image URL: https://images.pexels.com/photos/36881833/pexels-photo-36881833.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-12/C-12.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Yelena HeyTam
- Why it fits: Interior with soft pink curtains, a tufted bench and desk — soft pink curtains.

### C-12.3 — Light beige and pink bedroom

- Source: Pexels
- Source page: https://www.pexels.com/photo/light-beige-and-pink-bedroom-7045834/
- Direct image URL: https://images.pexels.com/photos/7045834/pexels-photo-7045834.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-12/C-12.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Bright bedroom with floral wallpaper in beige and pink — soft pink + beige.

---

## C-13 — Purple family — three purples [1.2 · hue family]

Contrast: Purple accents, purple bedding, and a purple headboard.

### C-13.1 — Room With Bed and Wooden Floor

- Source: Pexels
- Source page: https://www.pexels.com/photo/room-with-bed-and-wooden-floor-1743229/
- Direct image URL: https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-13/C-13.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Viaceslav Kat
- Why it fits: Stylish modern bedroom with purple accents and elegant lighting — purple accents.

### C-13.2 — Purple Blanket

- Source: Pexels
- Source page: https://www.pexels.com/photo/purple-blanket-1743231/
- Direct image URL: https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-13/C-13.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Viaceslav Kat
- Why it fits: Elegant bedroom with purple decor and a mirror wardrobe — purple bedding/decor.

### C-13.3 — Purple Headboard on a Brown Brick Wall

- Source: Pexels
- Source page: https://www.pexels.com/photo/purple-headboard-on-a-brown-brick-wall-7195861/
- Direct image URL: https://images.pexels.com/photos/7195861/pexels-photo-7195861.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-13/C-13.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Contemporary bedroom with a brick wall and vibrant pillows — purple headboard.

---

## C-14 — Orange / terracotta family [1.2 · hue family]

Contrast: Orange sofa with plants, orange cushions in a render, and terracotta pots.

### C-14.1 — Orange Sofa and Plants

- Source: Pexels
- Source page: https://www.pexels.com/photo/orange-sofa-and-plants-5902841/
- Direct image URL: https://images.pexels.com/photos/5902841/pexels-photo-5902841.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-14/C-14.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: kaboompics.com
- Why it fits: Modern living room with an orange sofa and green plants — vivid warm orange.

### C-14.2 — Living Room 3D Render with Interior Design by NONAGON studio.png

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3ALiving_Room_3D_Render_with_Interior_Design_by_NONAGON_studio.png
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Living_Room_3D_Render_with_Interior_Design_by_NONAGON_studio.png/960px-Living_Room_3D_Render_with_Interior_Design_by_NONAGON_studio.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-14/C-14.2.png
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: Isobelmckenzie
- Why it fits: 3D render of a living room with a taupe sofa and orange chevron cushions — orange as a cushion accent. (Render, not a photograph.)

### C-14.3 — Vintage Radio on a Stand on the Wall by the Leaves

- Source: Pexels
- Source page: https://www.pexels.com/photo/vintage-radio-on-a-stand-on-the-wall-by-the-leaves-24994847/
- Direct image URL: https://images.pexels.com/photos/24994847/pexels-photo-24994847.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-14/C-14.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Leticia Curvelo
- Why it fits: Warm interior with terracotta pots and vines — terracotta as a warm accent.

---

## C-15 — Neutrals family — beige [1.2 · hue family]

Contrast: Three all-beige living rooms in different styles.

### C-15.1 — Minimalist Beige Living Room with Flowers

- Source: Pexels
- Source page: https://www.pexels.com/photo/minimalist-beige-living-room-with-flowers-32922278/
- Direct image URL: https://images.pexels.com/photos/32922278/pexels-photo-32922278.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-15/C-15.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Letícia Alvares
- Why it fits: Serene minimalist living room with a beige armchair and yellow flowers — soft beige.

### C-15.2 — Room with TV Screen and Beige Furniture

- Source: Pexels
- Source page: https://www.pexels.com/photo/room-with-tv-screen-and-beige-furniture-7166933/
- Direct image URL: https://images.pexels.com/photos/7166933/pexels-photo-7166933.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-15/C-15.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Sleek beige living room with a TV, sofa and elegant lighting — all-beige room.

### C-15.3 — Furniture in Minimalist Interior Design

- Source: Pexels
- Source page: https://www.pexels.com/photo/furniture-in-minimalist-interior-design-15867424/
- Direct image URL: https://images.pexels.com/photos/15867424/pexels-photo-15867424/free-photo-of-furniture-in-minimalist-interior-design.png?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-15/C-15.3.png
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Thới Nam Cao
- Why it fits: Cosy minimalist living room with a beige sofa and neutral tones — soft beige room.

---

## C-16 — Bright white vs dark moody [1.3 · light vs dark]

Contrast: Soft white room vs black-furniture room vs a dark monochrome room.

### C-16.1 — Bright Modern Living Room With Soft White Interiors

- Source: Pexels
- Source page: https://www.pexels.com/photo/bright-modern-living-room-with-soft-white-interiors-29012619/
- Direct image URL: https://images.pexels.com/photos/29012619/pexels-photo-29012619.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-16/C-16.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Beyza Kılıçdere
- Why it fits: Minimalist living room with soft white sofas and large curtains — very light room.

### C-16.2 — Modern Living Room with Stylish Black Furniture

- Source: Pexels
- Source page: https://www.pexels.com/photo/modern-living-room-with-stylish-black-furniture-34131464/
- Direct image URL: https://images.pexels.com/photos/34131464/pexels-photo-34131464.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-16/C-16.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Fernanda Neitzel
- Why it fits: Contemporary living room with dark furniture and modern decor — dark furniture palette.

### C-16.3 — Grayscale Photo of a Dark Living Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/grayscale-photo-of-a-dark-living-room-7059907/
- Direct image URL: https://images.pexels.com/photos/7059907/pexels-photo-7059907.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-16/C-16.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Andrew Neel
- Why it fits: Monochrome dark living room with a couch by the window — very dark, low-key room.

---

## C-17 — Light vs dark bedrooms [1.3 · light vs dark]

Contrast: Bright minimalist bedroom vs a dark historic bedroom vs a white-walled room.

### C-17.1 — Modern Living Room in Kosovo with Minimalist Design

- Source: Pexels
- Source page: https://www.pexels.com/photo/modern-living-room-in-kosovo-with-minimalist-design-31594915/
- Direct image URL: https://images.pexels.com/photos/31594915/pexels-photo-31594915.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-17/C-17.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Edmond Elshani
- Why it fits: Bright minimalist living room with a sectional sofa and natural light — light room.

### C-17.2 — Thomas Hart Benton Home and Studio State Historic Site - home - a dark bedroom.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AThomas_Hart_Benton_Home_and_Studio_State_Historic_Site_-_home_-_a_dark_bedroom.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Thomas_Hart_Benton_Home_and_Studio_State_Historic_Site_-_home_-_a_dark_bedroom.jpg/960px-Thomas_Hart_Benton_Home_and_Studio_State_Historic_Site_-_home_-_a_dark_bedroom.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-17/C-17.2.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: Ser Amantio di Nicolao
- Why it fits: Dark bedroom at the Thomas Hart Benton Home and Studio State Historic Site — dim room with a four-poster bed, lamp glow and dark rug. Visually confirmed dark on 2026-12-03 (downloaded file viewed); replaces the Amantaka canopy-bed image, which was bright/white, not dark.

### C-17.3 — Photo of a Room with White Walls

- Source: Pexels
- Source page: https://www.pexels.com/photo/photo-of-a-room-with-white-walls-11112251/
- Direct image URL: https://images.pexels.com/photos/11112251/pexels-photo-11112251.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-17/C-17.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Ksenia Chernaya
- Why it fits: Minimalist living room with white walls and contemporary furniture — pale, light room.

---

## C-18 — Light vs dark green [1.3 · light vs dark]

Contrast: Light green-accent bedroom vs emerald bedding vs a deep green room — same hue, different lightness.

### C-18.1 — Modern Cozy Bedroom with Natural Light and Green Decor

- Source: Pexels
- Source page: https://www.pexels.com/photo/modern-cozy-bedroom-with-natural-light-and-green-decor-29252367/
- Direct image URL: https://images.pexels.com/photos/29252367/pexels-photo-29252367.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-18/C-18.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Mateusz Pielech
- Why it fits: Stylish bedroom with green accents, natural light and plants — light green room.

### C-18.2 — Cozy Bedroom Interior with Green Bedding

- Source: Pexels
- Source page: https://www.pexels.com/photo/cozy-bedroom-interior-with-green-bedding-38962130
- Direct image URL: https://images.pexels.com/photos/38962130/pexels-photo-38962130.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-18/C-18.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Dmitriy Steinke
- Why it fits: Modern bedroom with emerald green bedding — deep, saturated green.

### C-18.3 — 6533. Green Living Room.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3A6533._Green_Living_Room.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/6533._Green_Living_Room.jpg/960px-6533._Green_Living_Room.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-18/C-18.3.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: GAlexandrova
- Why it fits: Green living room (Derzhavin Palace series, GAlexandrova) — deep green room.

---

## C-19 — Pale pastel vs deep saturated [1.3 · light vs dark]

Contrast: Pale pastel bedroom vs a dim moody room vs deep red Pompeii frescoes.

### C-19.1 — Comfortable bedroom in modern flat

- Source: Pexels
- Source page: https://www.pexels.com/photo/comfortable-bedroom-in-modern-flat-6636243/
- Direct image URL: https://images.pexels.com/photos/6636243/pexels-photo-6636243.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-19/C-19.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Serene contemporary bedroom in pastel tones — pale, muted pastels.

### C-19.2 — Moody Living Room with Soft Lighting Ambiance

- Source: Pexels
- Source page: https://www.pexels.com/photo/moody-living-room-with-soft-lighting-ambiance-34937978/
- Direct image URL: https://images.pexels.com/photos/34937978/pexels-photo-34937978.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-19/C-19.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Eyüpcan Timur
- Why it fits: Cosy living room with dim lighting and elegant furniture — dark, warm, low light.

### C-19.3 — Villa of the Mysteries - Pompeii Scavi - 49347273716.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AVilla_of_the_Mysteries_-_Pompeii_Scavi_-_49347273716.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Villa_of_the_Mysteries_-_Pompeii_Scavi_-_49347273716.jpg/960px-Villa_of_the_Mysteries_-_Pompeii_Scavi_-_49347273716.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-19/C-19.3.jpg
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: MumblerJamie
- Why it fits: Room of the Mysteries, Villa of the Mysteries, Pompeii — ancient frescoed room in deep reds (photograph of a real historic room).

---

## C-20 — White minimal vs black / dark [1.3 · light vs dark]

Contrast: White couch room vs dark wooden floors in dim light vs an empty all-white room.

### C-20.1 — Minimal Interior Design of a Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/minimal-interior-design-of-a-room-12277221/
- Direct image URL: https://images.pexels.com/photos/12277221/pexels-photo-12277221.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-20/C-20.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: dada_design
- Why it fits: Bright, modern interior with a white couch and wooden shelves — light, minimal room.

### C-20.2 — Moody Interior with Dark Wooden Flooring and Soft Light

- Source: Pexels
- Source page: https://www.pexels.com/photo/moody-interior-with-dark-wooden-flooring-and-soft-light-35034078/
- Direct image URL: https://images.pexels.com/photos/35034078/pexels-photo-35034078.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-20/C-20.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Connor Scott McManus
- Why it fits: Dimly lit room with dark wooden floors and sunlight through a window — dark with light contrast.

### C-20.3 — A empty room with white walls and carpet

- Source: Pexels
- Source page: https://www.pexels.com/photo/a-empty-room-with-white-walls-and-carpet-18559639/
- Direct image URL: https://images.pexels.com/photos/18559639/pexels-photo-18559639.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-20/C-20.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Stephen Leonardi
- Why it fits: Bright, empty room with white walls and a window — near-all-white, very light.

---

## C-21 — Bright open-plan vs dim candlelit [1.3 · light vs dark]

Contrast: Bright open-plan room vs a candlelit dark room vs a dark room with window light.

### C-21.1 — Open Plan Living Interior

- Source: Pexels
- Source page: https://www.pexels.com/photo/open-plan-living-interior-6492403/
- Direct image URL: https://images.pexels.com/photos/6492403/pexels-photo-6492403.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-21/C-21.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Bright, open-plan living and dining area, minimalist — light and spacious.

### C-21.2 — Candles on Table in Dark Room with Retro Interior Design

- Source: Pexels
- Source page: https://www.pexels.com/photo/candles-on-table-in-dark-room-with-retro-interior-design-6715111/
- Direct image URL: https://images.pexels.com/photos/6715111/pexels-photo-6715111.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-21/C-21.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: cottonbro studio
- Why it fits: Dimly lit vintage room with candles and retro decor — dark, candlelit room.

### C-21.3 — An Empty Dark Room with a Curtain Hanging Loose on Window

- Source: Pexels
- Source page: https://www.pexels.com/photo/an-empty-dark-room-with-a-curtain-hanging-loose-on-window-10667706/
- Direct image URL: https://images.pexels.com/photos/10667706/pexels-photo-10667706.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-21/C-21.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Matin Ziya
- Why it fits: Dark room with open windows casting soft light and shadows — dark, moody room.

---

## C-22 — Bright vs dark — living rooms [1.3 · light vs dark]

Contrast: Bright spacious room vs a shadowy minimalist room vs a dark old-window room.

### C-22.1 — Interior of cozy living room

- Source: Pexels
- Source page: https://www.pexels.com/photo/interior-of-cozy-living-room-5570222/
- Direct image URL: https://images.pexels.com/photos/5570222/pexels-photo-5570222.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-22/C-22.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Jonathan Borba
- Why it fits: Bright, spacious modern living room with minimalist decor — light room.

### C-22.2 — Moody Interior with Soft Light and Shadows

- Source: Pexels
- Source page: https://www.pexels.com/photo/moody-interior-with-soft-light-and-shadows-35657809/
- Direct image URL: https://images.pexels.com/photos/35657809/pexels-photo-35657809.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-22/C-22.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Yunuen Zempoaltecatl
- Why it fits: Minimalist interior with soft morning light casting shadows on a wall — dark, shadowy room.

### C-22.3 — A Dark Room with Old Windows

- Source: Pexels
- Source page: https://www.pexels.com/photo/a-dark-room-with-old-windows-19292018/
- Direct image URL: https://images.pexels.com/photos/19292018/pexels-photo-19292018.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-22/C-22.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Rakta Kunda
- Why it fits: Moody black-and-white silhouette of an old window — dark, low-light interior.

---

## C-23 — Muted neutrals vs vivid colour [1.4 · muted vs vivid]

Contrast: Calm beige room vs a highly saturated colourful room vs vivid pillows and rug.

### C-23.1 — Minimalist Living Room with Neutral Tones

- Source: Pexels
- Source page: https://www.pexels.com/photo/minimalist-living-room-with-neutral-tones-32922275/
- Direct image URL: https://images.pexels.com/photos/32922275/pexels-photo-32922275.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-23/C-23.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Letícia Alvares
- Why it fits: Peaceful interior with a beige sofa and wooden table — calm neutrals.

### C-23.2 — Luxurious Interior Design of a Living Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/luxurious-interior-design-of-a-living-room-7195529/
- Direct image URL: https://images.pexels.com/photos/7195529/pexels-photo-7195529.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-23/C-23.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Modern living room with vibrant colours and chic furniture — highly saturated room.

### C-23.3 — Sofa and armchairs in modern room

- Source: Pexels
- Source page: https://www.pexels.com/photo/sofa-and-armchairs-in-modern-room-6758357/
- Direct image URL: https://images.pexels.com/photos/6758357/pexels-photo-6758357.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-23/C-23.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Contemporary living room with vibrant pillows and a colourful rug — vivid accents.

---

## C-24 — Muted pastel vs vivid yellow [1.4 · muted vs vivid]

Contrast: Muted pastel bedroom vs vivid yellow walls vs a colourful sofa room.

### C-24.1 — Modern bedroom interior with closet against bed in house

- Source: Pexels
- Source page: https://www.pexels.com/photo/modern-bedroom-interior-with-closet-against-bed-in-house-6980715/
- Direct image URL: https://images.pexels.com/photos/6980715/pexels-photo-6980715.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-24/C-24.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Contemporary bedroom with pastel furniture and warm lighting — muted pastels.

### C-24.2 — Bright and Inviting Living Room with Modern Decor

- Source: Pexels
- Source page: https://www.pexels.com/photo/bright-and-inviting-living-room-with-modern-decor-31602327
- Direct image URL: https://images.pexels.com/photos/31602327/pexels-photo-31602327.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-24/C-24.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: JAELEN KEMPSON
- Why it fits: Spacious living room with vibrant yellow walls — full vivid yellow walls.

### C-24.3 — Furniture in Living Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/furniture-in-living-room-17948130/
- Direct image URL: https://images.pexels.com/photos/17948130/pexels-photo-17948130.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-24/C-24.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Kirti Phadke
- Why it fits: Elegant living room with a colourful sofa and vibrant decor — multicolour room.

---

## C-25 — Muted mint vs vivid green [1.4 · muted vs vivid]

Note: 2-image set (not 3)

Contrast: Pale mint-green pillows vs a full vivid green room (2 images — no third verified vivid green was found).

### C-25.1 — Opened window and cozy couch with cushions

- Source: Pexels
- Source page: https://www.pexels.com/photo/opened-window-and-cozy-couch-with-cushions-4947736/
- Direct image URL: https://images.pexels.com/photos/4947736/pexels-photo-4947736.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-25/C-25.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Maria Orlova
- Why it fits: Serene living room with mint green pillows and an open window — pale, muted green.

### C-25.2 — 6531.3. Green Living Room.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3A6531.3._Green_Living_Room.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/6531.3._Green_Living_Room.jpg/960px-6531.3._Green_Living_Room.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-25/C-25.2.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: GAlexandrova
- Why it fits: Green living room (Derzhavin Palace series, GAlexandrova) — full green room.

---

## C-26 — Muted blue-grey vs clearer blue [1.4 · muted vs vivid]

Contrast: Muted blue-grey room vs a muted blue dresser room vs a soft floral room — muted end of blue.

### C-26.1 — Table and Chairs in Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/table-and-chairs-in-room-7546565/
- Direct image URL: https://images.pexels.com/photos/7546565/pexels-photo-7546565.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-26/C-26.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Bright modern living room in blue and grey tones — muted, desaturated blue.

### C-26.2 — Stylish Vintage Living Room Interior with Mirror

- Source: Pexels
- Source page: https://www.pexels.com/photo/stylish-vintage-living-room-interior-with-mirror-31199402/
- Direct image URL: https://images.pexels.com/photos/31199402/pexels-photo-31199402.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-26/C-26.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: pixelman Dapha
- Why it fits: Vintage living room with a blue dresser and mirror — muted blue furniture piece.

### C-26.3 — Living room interior with furniture and flowers in vase

- Source: Pexels
- Source page: https://www.pexels.com/photo/living-room-interior-with-furniture-and-flowers-in-vase-5825576/
- Direct image URL: https://images.pexels.com/photos/5825576/pexels-photo-5825576.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-26/C-26.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Charlotte May
- Why it fits: Serene living room with soft furniture and floral decor — soft, muted colours.

---

## C-27 — Muted pink vs vivid red / pink [1.4 · muted vs vivid]

Contrast: Pale pastel walls vs a vivid red blanket vs a vivid pink bubble wall.

### C-27.1 — Bedroom Interior Design

- Source: Pexels
- Source page: https://www.pexels.com/photo/bedroom-interior-design-11125421/
- Direct image URL: https://images.pexels.com/photos/11125421/pexels-photo-11125421.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-27/C-27.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Curtis Adams
- Why it fits: Clean modern bedroom with pastel walls and white furniture — pale pastel walls.

### C-27.2 — Cozy Bedroom with Mosquito Net and Vibrant Decor

- Source: Pexels
- Source page: https://www.pexels.com/photo/cozy-bedroom-with-mosquito-net-and-vibrant-decor-33613737/
- Direct image URL: https://images.pexels.com/photos/33613737/pexels-photo-33613737.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-27/C-27.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Enock Ojambo
- Why it fits: Cosy bedroom with a vibrant red blanket and pillows — vivid red bedding.

### C-27.3 — Pink Bubble Wall - Madrid 01.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3APink_Bubble_Wall_-_Madrid_01.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Pink_Bubble_Wall_-_Madrid_01.jpg/960px-Pink_Bubble_Wall_-_Madrid_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-27/C-27.3.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: Javier Perez Montes
- Why it fits: Wall decorated with pink bubbles, Madrid — vivid pink wall (business premises, not a home).

---

## C-28 — Muted earth vs vivid multicolour [1.4 · muted vs vivid]

Contrast: Beige minimal room vs vibrant sofas vs a colourful Granada apartment living room.

### C-28.1 — Minimalist Interior with Sofa and Blank Canvas

- Source: Pexels
- Source page: https://www.pexels.com/photo/art-relaxation-bed-architecture-6800942/
- Direct image URL: https://images.pexels.com/photos/6800942/pexels-photo-6800942.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-28/C-28.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Artem Podrez
- Why it fits: Minimalist living room with a beige sofa and a blank canvas on a neutral wall.

### C-28.2 — Interior of modern studio apartment furnished with sofa and counter

- Source: Pexels
- Source page: https://www.pexels.com/photo/interior-of-modern-studio-apartment-furnished-with-sofa-and-counter-7018831/
- Direct image URL: https://images.pexels.com/photos/7018831/pexels-photo-7018831.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-28/C-28.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Contemporary living room with vibrant sofas — saturated sofa colour.

### C-28.3 — Artchapiz1 artchapiz.es apartment rental granada 01.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AArtchapiz1_artchapiz.es_apartment_rental_granada_01.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Artchapiz1_artchapiz.es_apartment_rental_granada_01.jpg/960px-Artchapiz1_artchapiz.es_apartment_rental_granada_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-28/C-28.3.jpg
- Licence: CC0
- Licence tag: CC0
- Photographer / author: Artchapiz
- Why it fits: Living room at an apartment in Granada (artchapiz.es) — white sofa with vivid red, yellow, blue and orange cushions and a large colourful abstract painting. Visually confirmed vivid multicolour on 2026-12-03 (downloaded file viewed); visual-check flag resolved, image kept.

---

## C-29 — Soft yellow vs bold yellow [1.4 · muted vs vivid]

Contrast: Soft yellow chair accent vs a vivid yellow room with a red couch vs a full yellow room.

### C-29.1 — Cozy Minimalist Interior with Yellow Accents

- Source: Pexels
- Source page: https://www.pexels.com/photo/cozy-minimalist-interior-with-yellow-accents-36245605/
- Direct image URL: https://images.pexels.com/photos/36245605/pexels-photo-36245605.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-29/C-29.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Luk Sauvage
- Why it fits: Minimalist living room with a yellow chair and plants — soft yellow accent.

### C-29.2 — Interior Design of a Living Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/interior-design-of-a-living-room-9089220/
- Direct image URL: https://images.pexels.com/photos/9089220/pexels-photo-9089220.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-29/C-29.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: RDNE Stock project
- Why it fits: Vibrant yellow room with a red couch and retro decor — vivid yellow + red.

### C-29.3 — 6524.2. Yellow Living Room.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3A6524.2._Yellow_Living_Room.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/6524.2._Yellow_Living_Room.jpg/960px-6524.2._Yellow_Living_Room.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-29/C-29.3.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: GAlexandrova
- Why it fits: Yellow living room (Derzhavin Palace series, GAlexandrova) — full yellow room.

---

## C-30 — Blue accent vs full blue [1.5 · accent vs full]

Contrast: Blue accents with a fireplace vs a whole blue-wall historic room vs a blue hallway wall.

### C-30.1 — A Home Interior

- Source: Pexels
- Source page: https://www.pexels.com/photo/a-home-interior-7746949/
- Direct image URL: https://images.pexels.com/photos/7746949/pexels-photo-7746949.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-30/C-30.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Rustic living room with blue accents and a fireplace — blue as an accent colour.

### C-30.2 — 1098331 II Star KILLERTON HOUSE, interior, ground floor blue wall room Broadclyst 20250831 0010.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3A1098331_II_Star_KILLERTON_HOUSE%2C_interior%2C_ground_floor_blue_wall_room_Broadclyst_20250831_0010.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/1098331_II_Star_KILLERTON_HOUSE%2C_interior%2C_ground_floor_blue_wall_room_Broadclyst_20250831_0010.jpg/960px-1098331_II_Star_KILLERTON_HOUSE%2C_interior%2C_ground_floor_blue_wall_room_Broadclyst_20250831_0010.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-30/C-30.2.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: Tilman2007
- Why it fits: Ground-floor blue-wall room, Killerton House — historic room with blue walls.

### C-30.3 — Hohenloher Freilandmuseum - Baugruppe Mühlental - Mahlmühle aus Weipertshofen - Flur - blaue Wand mit Feuerlöscher (2).jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AHohenloher_Freilandmuseum_-_Baugruppe_M%C3%BChlental_-_Mahlm%C3%BChle_aus_Weipertshofen_-_Flur_-_blaue_Wand_mit_Feuerl%C3%B6scher_%282%29.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Hohenloher_Freilandmuseum_-_Baugruppe_M%C3%BChlental_-_Mahlm%C3%BChle_aus_Weipertshofen_-_Flur_-_blaue_Wand_mit_Feuerl%C3%B6scher_%282%29.jpg/960px-Hohenloher_Freilandmuseum_-_Baugruppe_M%C3%BChlental_-_Mahlm%C3%BChle_aus_Weipertshofen_-_Flur_-_blaue_Wand_mit_Feuerl%C3%B6scher_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-30/C-30.3.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: Roman Eisele
- Why it fits: Hallway of a historic gristmill (open-air museum) with a blue wall — full blue wall.

---

## C-31 — Green accent vs full green [1.5 · accent vs full]

Contrast: Green bookshelves accent vs a full green wall vs a green sofa as the main piece.

### C-31.1 — Cozy Modern Living Room with Fireplace

- Source: Pexels
- Source page: https://www.pexels.com/photo/cozy-modern-living-room-with-fireplace-36777970/
- Direct image URL: https://images.pexels.com/photos/36777970/pexels-photo-36777970.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-31/C-31.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Curtis Adams
- Why it fits: Contemporary living room with green bookshelves and a fireplace — green joinery accent.

### C-31.2 — Cozy bed and wooden wardrobe in contemporary bedroom

- Source: Pexels
- Source page: https://www.pexels.com/photo/cozy-bed-and-wooden-wardrobe-in-contemporary-bedroom-6585606/
- Direct image URL: https://images.pexels.com/photos/6585606/pexels-photo-6585606.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-31/C-31.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Elegant bedroom with a green wall and wooden wardrobe — green wall, full coverage.

### C-31.3 — A Green Couches Near the Plants

- Source: Pexels
- Source page: https://www.pexels.com/photo/a-green-couches-near-the-plants-6197232/
- Direct image URL: https://images.pexels.com/photos/6197232/pexels-photo-6197232.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-31/C-31.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Patina interieurarchitectuur
- Why it fits: Modern living room with a green sofa, yellow chairs and plants — green + yellow together.

---

## C-32 — Red accent vs full red [1.5 · accent vs full]

Contrast: Small red accents in a bedroom and a living room vs a full red-brick café wall.

### C-32.1 — Photo of a Bedroom with Concrete Walls

- Source: Pexels
- Source page: https://www.pexels.com/photo/photo-of-a-bedroom-with-concrete-walls-14770405/
- Direct image URL: https://images.pexels.com/photos/14770405/pexels-photo-14770405.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-32/C-32.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Enes Sözen
- Why it fits: Elegant bedroom with red accents and framed wall art — red as a small accent.

### C-32.2 — Modern Living Room Interior with Red Accents

- Source: Pexels
- Source page: https://www.pexels.com/photo/modern-living-room-interior-with-red-accents-36601406/
- Direct image URL: https://images.pexels.com/photos/36601406/pexels-photo-36601406.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-32/C-32.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Ritam Das
- Why it fits: Modern living room with red flowers, a clock and wooden accents — red accents.

### C-32.3 — 2026.02.28 Red Brick Wall Interior Kaviarnia Navahrudak Hrodna Grodno Region Belarus.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3A2026.02.28_Red_Brick_Wall_Interior_Kaviarnia_Navahrudak_Hrodna_Grodno_Region_Belarus.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/2026.02.28_Red_Brick_Wall_Interior_Kaviarnia_Navahrudak_Hrodna_Grodno_Region_Belarus.jpg/960px-2026.02.28_Red_Brick_Wall_Interior_Kaviarnia_Navahrudak_Hrodna_Grodno_Region_Belarus.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-32/C-32.3.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: Rabbi Mendl
- Why it fits: Old red-brick wall inside a café in Navahrudak — full red wall in an interior.

---

## C-33 — Yellow accent vs full yellow [1.5 · accent vs full]

Contrast: A single yellow armchair and a small yellow bouquet vs a whole yellow study.

### C-33.1 — Interior of stylish living room with yellow soft furniture

- Source: Pexels
- Source page: https://www.pexels.com/photo/interior-of-stylish-living-room-with-yellow-soft-furniture-4138152/
- Direct image URL: https://images.pexels.com/photos/4138152/pexels-photo-4138152.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-33/C-33.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Joanna Bogacz
- Why it fits: Stylish living room with a yellow armchair — yellow as a single accent chair.

### C-33.2 — Interior of living room with sofa and table

- Source: Pexels
- Source page: https://www.pexels.com/photo/interior-of-living-room-with-sofa-and-table-4946721/?utm_content=attributionCopyText&
- Direct image URL: https://images.pexels.com/photos/4946721/pexels-photo-4946721.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-33/C-33.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Maria Orlova
- Why it fits: Cosy living room with a bouquet of yellow roses on the coffee table — small yellow accent.

### C-33.3 — Nieborów Palace - The Yellow Study.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3ANiebor%C3%B3w_Palace_-_The_Yellow_Study.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Niebor%C3%B3w_Palace_-_The_Yellow_Study.jpg/960px-Niebor%C3%B3w_Palace_-_The_Yellow_Study.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-33/C-33.3.jpg
- Licence: CC BY-SA 3.0
- Licence tag: CC BY-SA 3.0
- Photographer / author: Tarkan18
- Why it fits: The Yellow Study, Nieborów Palace — historic room in yellow.

---

## C-34 — Pink accent vs full pink [1.5 · accent vs full]

Contrast: A pink bed accent vs a pale pink historic bedroom vs a pink-tiled bathroom.

### C-34.1 — Wooden bedside table and mirror in contemporary room

- Source: Pexels
- Source page: https://www.pexels.com/photo/wooden-bedside-table-and-mirror-in-contemporary-room-6585614/
- Direct image URL: https://images.pexels.com/photos/6585614/pexels-photo-6585614.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-34/C-34.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Modern bedroom corner with a pink bed, nightstand and green accent wall — pink bed accent.

### C-34.2 — Bedroom of the Marquise de Dampierre at Château de Dampierre (Aube) – La Vie à la campagne, 1924.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3ABedroom_of_the_Marquise_de_Dampierre_at_Ch%C3%A2teau_de_Dampierre_%28Aube%29_%E2%80%93_La_Vie_%C3%A0_la_campagne%2C_1924.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Bedroom_of_the_Marquise_de_Dampierre_at_Ch%C3%A2teau_de_Dampierre_%28Aube%29_%E2%80%93_La_Vie_%C3%A0_la_campagne%2C_1924.jpg/960px-Bedroom_of_the_Marquise_de_Dampierre_at_Ch%C3%A2teau_de_Dampierre_%28Aube%29_%E2%80%93_La_Vie_%C3%A0_la_campagne%2C_1924.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-34/C-34.2.jpg
- Licence: Public domain (as stated on the file page)
- Licence tag: Public domain
- Photographer / author: Unknown photographer
- Why it fits: Bedroom of the Marquise de Dampierre, Château de Dampierre — pale pink painted decoration with almond-green lines (historic photograph).

### C-34.3 — Pink and black bathroom.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3APink_and_black_bathroom.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Pink_and_black_bathroom.jpg/960px-Pink_and_black_bathroom.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-34/C-34.3.jpg
- Licence: CC BY-SA 3.0
- Licence tag: CC BY-SA 3.0
- Photographer / author: Downtowngal
- Why it fits: 1920s bathroom with original light thulian pink and black tile — pink + black in one room.

---

## C-35 — Purple accent vs full purple [1.5 · accent vs full]

Contrast: Small purple petals on white bedding vs a full purple sofa vs lilac/blue painting.

### C-35.1 — Purple Flower Petals on the Bed

- Source: Pexels
- Source page: https://www.pexels.com/photo/purple-flower-petals-on-the-bed-17301475/
- Direct image URL: https://images.pexels.com/photos/17301475/pexels-photo-17301475.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-35/C-35.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: UMUT RAW
- Why it fits: Elegant bedroom with purple petals on white bedding — small purple accent.

### C-35.2 — Dining and Living Room Furnitures in Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/dining-and-living-room-furnitures-in-room-259580/
- Direct image URL: https://images.pexels.com/photos/259580/pexels-photo-259580.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-35/C-35.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Pixabay
- Why it fits: Elegant living room with a purple sofa and dining area — full purple sofa.

### C-35.3 — Living room with lilac curtins and blue Clematis.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3ALiving_room_with_lilac_curtins_and_blue_Clematis.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Living_room_with_lilac_curtins_and_blue_Clematis.jpg/960px-Living_room_with_lilac_curtins_and_blue_Clematis.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-35/C-35.3.jpg
- Licence: Public domain (as stated on the file page)
- Licence tag: Public domain
- Photographer / author: Anna Ancher
- Why it fits: Painting: living room with lilac curtains and blue Clematis, by Anna Ancher — muted lilac-blue (painting, not a photograph).

---

## C-36 — Neutral accent vs full neutral [1.5 · accent vs full]

Contrast: Beige sofa in a bright room vs a beige armchair vs a neutral-wall vanity room.

### C-36.1 — Bright Modern Living Room with Neutral Tones

- Source: Pexels
- Source page: https://www.pexels.com/photo/bright-modern-living-room-with-neutral-tones-37184169/
- Direct image URL: https://images.pexels.com/photos/37184169/pexels-photo-37184169.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-36/C-36.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Peter Vang
- Why it fits: Modern living room with a beige sofa, large window and floral decor — bright neutrals.

### C-36.2 — Cozy room with armchair and cabinet

- Source: Pexels
- Source page: https://www.pexels.com/photo/cozy-room-with-armchair-and-cabinet-5997975/
- Direct image URL: https://images.pexels.com/photos/5997975/pexels-photo-5997975.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-36/C-36.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Stylish living room with a beige armchair, wooden cabinet and soft lighting — beige accent chair.

### C-36.3 — Modern wooden vanity with round mirror in minimalistic interior design.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AModern_wooden_vanity_with_round_mirror_in_minimalistic_interior_design.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Modern_wooden_vanity_with_round_mirror_in_minimalistic_interior_design.jpg/960px-Modern_wooden_vanity_with_round_mirror_in_minimalistic_interior_design.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-36/C-36.3.jpg
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Shixart1985
- Why it fits: Modern wooden vanity with a round mirror against a neutral wall — minimalist, neutral room.

---

## C-37 — Harmony — the colour wheel itself [1.6 · harmony]

Contrast: Three colour-wheel references: hue–saturation circle, HSV circle, and the 1766 Harris wheel.

### C-37.1 — Color circle (hue-sat).png

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AColor_circle_%28hue-sat%29.png
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/5/51/Color_circle_%28hue-sat%29.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled
- Local file: images/colours/C-37/C-37.1.png
- Licence: CC BY-SA 3.0
- Licence tag: CC BY-SA 3.0
- Photographer / author: Not stated on file page
- Why it fits: Colour circle (hue–saturation) diagram — reference image showing hues around the wheel. Artist not stated on the file page.

### C-37.2 — HSV circle (value 1).png

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AHSV_circle_%28value_1%29.png
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/HSV_circle_%28value_1%29.png/960px-HSV_circle_%28value_1%29.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-37/C-37.2.png
- Licence: CC0
- Licence tag: CC0
- Photographer / author: Crossover1370
- Why it fits: HSV colour circle (value = 1) diagram — reference image showing hue as angle and saturation as distance from the centre.

### C-37.3 — Moses Harris, Prismatic Colour Wheel, 1766.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AMoses_Harris%2C_Prismatic_Colour_Wheel%2C_1766.jpg
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/c/ca/Moses_Harris%2C_Prismatic_Colour_Wheel%2C_1766.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled
- Local file: images/colours/C-37/C-37.3.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: Zenao1
- Why it fits: Moses Harris, Prismatic Colour Wheel, 1766 — historic colour wheel (facsimile; file uploaded by Zenao1).

---

## C-38 — Harmony — complementary colours [1.6 · harmony]

Contrast: Blue + orange in one bedroom, complementary Burano houses, and a complementary street scene.

### C-38.1 — Stylish bedroom interior featuring a unique headboard design with geometric patterns and elegant bedding decor.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AStylish_bedroom_interior_featuring_a_unique_headboard_design_with_geometric_patterns_and_elegant_bedding_decor.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Stylish_bedroom_interior_featuring_a_unique_headboard_design_with_geometric_patterns_and_elegant_bedding_decor.jpg/960px-Stylish_bedroom_interior_featuring_a_unique_headboard_design_with_geometric_patterns_and_elegant_bedding_decor.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-38/C-38.1.jpg
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Shixart1985
- Why it fits: Modern bedroom with a headboard in blue and orange against a dark geometric wall — blue + orange in one room.

### C-38.2 — Houses of Burano painted with complementary colours.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AHouses_of_Burano_painted_with_complementary_colours.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Houses_of_Burano_painted_with_complementary_colours.jpg/960px-Houses_of_Burano_painted_with_complementary_colours.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-38/C-38.2.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: Marco Ober
- Why it fits: Houses of Burano painted with complementary colours — two adjacent houses in complementary colours.

### C-38.3 — Complementary Colours - geograph.org.uk - 1317337.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AComplementary_Colours_-_geograph.org.uk_-_1317337.jpg
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/f/f6/Complementary_Colours_-_geograph.org.uk_-_1317337.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled
- Local file: images/colours/C-38/C-38.3.jpg
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: David Lally
- Why it fits: Street scene in Lyme Regis filed under 'Complementary Colours' — complementary colours outside a home, for the concept.

---

## C-39 — Harmony — blue + yellow / green + yellow [1.6 · harmony]

Contrast: Blue walls + yellow wallpaper, yellow walls + green shutters, green wall + yellow shapes.

### C-39.1 — 2nd floor interior, Charles W. Adams House.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3A2nd_floor_interior%2C_Charles_W._Adams_House.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/2nd_floor_interior%2C_Charles_W._Adams_House.jpg/960px-2nd_floor_interior%2C_Charles_W._Adams_House.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-39/C-39.1.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: Eejjmm8888
- Why it fits: Bedroom interior, Charles W. Adams House — bright blue walls with yellow patterned wallpaper and a clawfoot tub (blue + yellow in one room).

### C-39.2 — Vintage Living Room with Rustic Decor and Green Shutters

- Source: Pexels
- Source page: https://www.pexels.com/photo/vintage-living-room-with-rustic-decor-and-green-shutters-31608289/
- Direct image URL: https://images.pexels.com/photos/31608289/pexels-photo-31608289.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-39/C-39.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Việt Anh Nguyễn
- Why it fits: Retro living room with yellow walls and green shutters — yellow + green together.

### C-39.3 — Interior wall decor featuring artificial grass.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AInterior_wall_decor_featuring_artificial_grass.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Interior_wall_decor_featuring_artificial_grass.jpg/960px-Interior_wall_decor_featuring_artificial_grass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-39/C-39.3.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: AndeyWiki
- Why it fits: Interior wall decor of artificial grass with geometric yellow shapes — green wall with yellow shapes.

---

## C-40 — Harmony — analogous warm (red, orange, yellow) [1.6 · harmony]

Contrast: Three warm neighbours: warm art-filled room, red curtains, warm mirror-and-armchair room.

### C-40.1 — Cozy Artistic Living Room Interior

- Source: Pexels
- Source page: https://www.pexels.com/photo/cozy-artistic-living-room-interior-32078257/
- Direct image URL: https://images.pexels.com/photos/32078257/pexels-photo-32078257.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-40/C-40.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Paul De Vota
- Why it fits: Warm living room with art on the wall and wooden furniture — warm, personal room.

### C-40.2 — Cozy Bedroom Interior with Red Curtains in Ahmedabad

- Source: Pexels
- Source page: https://www.pexels.com/photo/cozy-bedroom-interior-with-red-curtains-in-ahmedabad-31944411/
- Direct image URL: https://images.pexels.com/photos/31944411/pexels-photo-31944411.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-40/C-40.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Fahad Puthawala
- Why it fits: Cosy bedroom with red curtains and a colourful bedspread — warm red curtains.

### C-40.3 — Cozy Living Room with Mirror and Armchair

- Source: Pexels
- Source page: https://www.pexels.com/photo/cozy-living-room-with-mirror-and-armchair-35760081/
- Direct image URL: https://images.pexels.com/photos/35760081/pexels-photo-35760081.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-40/C-40.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: betül nur akyürek
- Why it fits: Warm living room with an armchair and illuminated mirror — warm, soft light.

---

## C-41 — Harmony — analogous cool (blue, green) [1.6 · harmony]

Note: 2-image set (not 3)

Contrast: Green velvet seating vs a blue-sofa glass-wall room (2 images — no third verified cool-analogous room was found).

### C-41.1 — A plush green velvet armchair occupies the corner of a bright living room.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AA_plush_green_velvet_armchair_occupies_the_corner_of_a_bright_living_room.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/A_plush_green_velvet_armchair_occupies_the_corner_of_a_bright_living_room.jpg/960px-A_plush_green_velvet_armchair_occupies_the_corner_of_a_bright_living_room.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-41/C-41.1.jpg
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Shixart1985
- Why it fits: Plush green velvet sofa/armchair in the corner of a bright living room, with a wooden side table and lamp — clear saturated green seating, visually confirmed on 2026-12-03 (downloaded file viewed). Close-up of the seating rather than a whole room. Pairs with the blue sofa in C-41.2 as analogous cool (green + blue neighbours). Replaces the Green Gables living room, which was warm pink/peach wallpaper with no blue.

### C-41.2 — A Cozy Living Room with Glass Wall

- Source: Pexels
- Source page: https://www.pexels.com/photo/a-cozy-living-room-with-glass-wall-12441656/
- Direct image URL: https://images.pexels.com/photos/12441656/pexels-photo-12441656.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-41/C-41.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Esteban Santiago Gonzalez
- Why it fits: Contemporary living room with a blue sofa and glass wall — clear mid-blue sofa.

---

## C-42 — Harmony — historic published colour schemes [1.6 · harmony]

Contrast: 1919 and 1922 colour-scheme plates for the home, plus a MET multi-colour interior drawing.

### C-42.1 — Color schemes for the home and model interiors (1919) (14780335601).jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AColor_schemes_for_the_home_and_model_interiors_%281919%29_%2814780335601%29.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Color_schemes_for_the_home_and_model_interiors_%281919%29_%2814780335601%29.jpg/960px-Color_schemes_for_the_home_and_model_interiors_%281919%29_%2814780335601%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-42/C-42.1.jpg
- Licence: No known copyright restrictions (as stated on the file page)
- Licence tag: No known copyright restrictions
- Photographer / author: Internet Archive Book Images
- Why it fits: Colour-scheme plate from 'Color schemes for the home and model interiors' (1919) — historic published colour schemes for rooms.

### C-42.2 — Color schemes for the home and model interiors (1922) (14764828625).jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AColor_schemes_for_the_home_and_model_interiors_%281922%29_%2814764828625%29.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Color_schemes_for_the_home_and_model_interiors_%281922%29_%2814764828625%29.jpg/960px-Color_schemes_for_the_home_and_model_interiors_%281922%29_%2814764828625%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-42/C-42.2.jpg
- Licence: No known copyright restrictions (as stated on the file page)
- Licence tag: No known copyright restrictions
- Photographer / author: Internet Archive Book Images
- Why it fits: Colour-scheme plate from 'Color schemes for the home and model interiors' (1922) — historic published colour schemes for rooms.

### C-42.3 — Interior Design with a Cream and Gray Chair, Red Curtain and Rug and Green, Blue and Red Panelled Wall MET DP806645.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AInterior_Design_with_a_Cream_and_Gray_Chair%2C_Red_Curtain_and_Rug_and_Green%2C_Blue_and_Red_Panelled_Wall_MET_DP806645.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Interior_Design_with_a_Cream_and_Gray_Chair%2C_Red_Curtain_and_Rug_and_Green%2C_Blue_and_Red_Panelled_Wall_MET_DP806645.jpg/960px-Interior_Design_with_a_Cream_and_Gray_Chair%2C_Red_Curtain_and_Rug_and_Green%2C_Blue_and_Red_Panelled_Wall_MET_DP806645.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-42/C-42.3.jpg
- Licence: CC0
- Licence tag: CC0
- Photographer / author: Creator:A. Kofmann
- Why it fits: MET drawing: interior design with a cream and grey chair, red curtain and rug, and green, blue and red panelled wall — many colours in one design (drawing, not a photograph).

---

## C-43 — Harmony — neutrals working together [1.6 · harmony]

Contrast: Three beige rooms where beige, white and wood sit together without a strong colour.

### C-43.1 — Modern living room interior in beige color

- Source: Pexels
- Source page: https://www.pexels.com/photo/modern-living-room-interior-in-beige-color-7512046/
- Direct image URL: https://images.pexels.com/photos/7512046/pexels-photo-7512046.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-43/C-43.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Modern living room with beige decor, sofa, TV and wooden flooring — beige throughout.

### C-43.2 — Small Living Room in the Apartment

- Source: Pexels
- Source page: https://www.pexels.com/photo/small-living-room-in-the-apartment-18470969/
- Direct image URL: https://images.pexels.com/photos/18470969/pexels-photo-18470969.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-43/C-43.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Alan Antony
- Why it fits: Minimalist living room with a beige sofa and coffee table — small beige room.

### C-43.3 — Living Room of a Home

- Source: Pexels
- Source page: https://www.pexels.com/photo/living-room-of-a-home-10258622/
- Direct image URL: https://images.pexels.com/photos/10258622/pexels-photo-10258622.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-43/C-43.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Get Lost Mike
- Why it fits: Bright living room with a beige sofa, large bay window and wooden flooring — beige + wood.

---

## C-44 — Emotion — calm [1.7 · colour & emotion]

Contrast: Soft white, pale pastels and calm beige — three low-arousal, restful rooms.

### C-44.1 — Elegant Minimalist Living Room Interior Design

- Source: Pexels
- Source page: https://www.pexels.com/photo/elegant-minimalist-living-room-interior-design-29012620/
- Direct image URL: https://images.pexels.com/photos/29012620/pexels-photo-29012620.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-44/C-44.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Beyza Kılıçdere
- Why it fits: Bright, airy minimalist living room with white furniture — light and calm.

### C-44.2 — Contemporary apartment interior design in pastel colors

- Source: Pexels
- Source page: https://www.pexels.com/photo/contemporary-apartment-interior-design-in-pastel-colors-7214470/
- Direct image URL: https://images.pexels.com/photos/7214470/pexels-photo-7214470.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-44/C-44.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Elegant minimalist bedroom in soft pastel colours — pale, calm pastels.

### C-44.3 — A Tidy Interior of a House

- Source: Pexels
- Source page: https://www.pexels.com/photo/a-tidy-interior-of-a-house-7404940/
- Direct image URL: https://images.pexels.com/photos/7404940/pexels-photo-7404940.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-44/C-44.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: cottonbro studio
- Why it fits: Stylish living room with a beige sofa, indoor plants and firewood — calm beige room.

---

## C-45 — Emotion — energising [1.7 · colour & emotion]

Contrast: Vibrant pillows, vibrant artwork and a bright yellow room — high-energy colour.

### C-45.1 — Throw Pillows on a Couch

- Source: Pexels
- Source page: https://www.pexels.com/photo/throw-pillows-on-a-couch-6721079/
- Direct image URL: https://images.pexels.com/photos/6721079/pexels-photo-6721079.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-45/C-45.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Terry Magallanes
- Why it fits: Bright living room with a soft sofa, vibrant pillows and a green plant — vivid cushions.

### C-45.2 — Living Room of a House

- Source: Pexels
- Source page: https://www.pexels.com/photo/living-room-of-a-house-8824579/
- Direct image URL: https://images.pexels.com/photos/8824579/pexels-photo-8824579.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-45/C-45.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Dan Hadley
- Why it fits: Spacious living room with grey sofas and vibrant artwork — vivid art against grey.

### C-45.3 — 6525.2. Yellow Living Room.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3A6525.2._Yellow_Living_Room.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/6525.2._Yellow_Living_Room.jpg/960px-6525.2._Yellow_Living_Room.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-45/C-45.3.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: GAlexandrova
- Why it fits: Yellow living room (Derzhavin Palace series, GAlexandrova) — bright yellow room.

---

## C-46 — Emotion — cosy [1.7 · colour & emotion]

Contrast: Warm minimalist room, warm vintage room, and a brown-sofa room — warm, enclosed, soft.

### C-46.1 — Warm Minimalist Living Room Interior Scene

- Source: Pexels
- Source page: https://www.pexels.com/photo/warm-minimalist-living-room-interior-scene-39529308/
- Direct image URL: https://images.pexels.com/photos/39529308/pexels-photo-39529308.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-46/C-46.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: B.M Shah-e-mulk
- Why it fits: Minimalist living room with warm tones and modern furniture — soft warm room.

### C-46.2 — Armchairs, a Sofa and a Rug in a Vintage Living Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/armchairs-a-sofa-and-a-rug-in-a-vintage-living-room-14949637/
- Direct image URL: https://images.pexels.com/photos/14949637/pexels-photo-14949637.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-46/C-46.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Joel Zar
- Why it fits: Warm, elegant vintage living room with armchairs and large windows.

### C-46.3 — Modern living room with stylish furniture and a view of the outdoors in a cozy apartment setting.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AModern_living_room_with_stylish_furniture_and_a_view_of_the_outdoors_in_a_cozy_apartment_setting.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Modern_living_room_with_stylish_furniture_and_a_view_of_the_outdoors_in_a_cozy_apartment_setting.jpg/960px-Modern_living_room_with_stylish_furniture_and_a_view_of_the_outdoors_in_a_cozy_apartment_setting.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-46/C-46.3.jpg
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Shixart1985
- Why it fits: Modern living room with a brown suede sofa, wooden coffee table and large windows — warm brown room.

---

## C-47 — Emotion — luxurious [1.7 · colour & emotion]

Contrast: Luxe hotel bedroom with red accents, ornate red armchair room, and a rich Arts & Crafts interior.

### C-47.1 — Neat Hotel Bedroom

- Source: Pexels
- Source page: https://www.pexels.com/photo/neat-hotel-bedroom-6876832/
- Direct image URL: https://images.pexels.com/photos/6876832/pexels-photo-6876832.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-47/C-47.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Quang Nguyen Vinh
- Why it fits: Luxurious hotel room with a double bed and red accents — red accents in a luxe room.

### C-47.2 — Couch, an Armchair, a Lamp and a TV in a Living Room

- Source: Pexels
- Source page: https://www.pexels.com/photo/couch-an-armchair-a-lamp-and-a-tv-in-a-living-room-8092159/
- Direct image URL: https://images.pexels.com/photos/8092159/pexels-photo-8092159.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-47/C-47.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Stylish living room with a plush sofa, red armchair and ornate decor — red armchair.

### C-47.3 — Living room of Little Holland House, Carshalton 2024-09-14.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3ALiving_room_of_Little_Holland_House%2C_Carshalton_2024-09-14.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Living_room_of_Little_Holland_House%2C_Carshalton_2024-09-14.jpg/960px-Living_room_of_Little_Holland_House%2C_Carshalton_2024-09-14.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-47/C-47.3.jpg
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Matt Brown
- Why it fits: Living room of Little Holland House, Carshalton — Arts & Crafts interior with dark wood panelling, wood ceiling, fireplace with decorative tiles and a patterned rug. Visually confirmed rich/luxurious on 2026-12-03 (downloaded file viewed); visual-check flag resolved, image kept.

---

## C-48 — Emotion — fresh [1.7 · colour & emotion]

Contrast: Vivid plants, bright airy room, and a bright white open room — light, clean, fresh.

### C-48.1 — Interior of cozy living room with modern furniture

- Source: Pexels
- Source page: https://www.pexels.com/photo/interior-of-cozy-living-room-with-modern-furniture-5825345/
- Direct image URL: https://images.pexels.com/photos/5825345/pexels-photo-5825345.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-48/C-48.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Charlotte May
- Why it fits: Stylish modern living room with wooden furniture and vibrant plants — fresh, vivid green plants.

### C-48.2 — Spacious living room with furniture

- Source: Pexels
- Source page: https://www.pexels.com/photo/spacious-living-room-with-furniture-6523298/
- Direct image URL: https://images.pexels.com/photos/6523298/pexels-photo-6523298.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-48/C-48.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Bright and airy minimalist living room — light, uncluttered room.

### C-48.3 — Interior of empty dining zone with chairs at table

- Source: Pexels
- Source page: https://www.pexels.com/photo/interior-of-empty-dining-zone-with-chairs-at-table-7061334/?utm_content=attributionCopyText&utm_medium=referral&utm_source=pexels
- Direct image URL: https://images.pexels.com/photos/7061334/pexels-photo-7061334.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-48/C-48.3.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Max Vakhtbovych
- Why it fits: Contemporary bright white living space with dining table and large windows — light and open.

---

## C-49 — Emotion — romantic [1.7 · colour & emotion]

Contrast: Vuillard's pink bedroom painting, a soft white sofa room, and an elegant historic yellow drawing room.

### C-49.1 — Edouard Vuillard - La Chambre rose (The Pink Bedroom) - GMA 2936 - National Galleries of Scotland.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AEdouard_Vuillard_-_La_Chambre_rose_%28The_Pink_Bedroom%29_-_GMA_2936_-_National_Galleries_of_Scotland.jpg
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/f/f4/Edouard_Vuillard_-_La_Chambre_rose_%28The_Pink_Bedroom%29_-_GMA_2936_-_National_Galleries_of_Scotland.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled
- Local file: images/colours/C-49/C-49.1.jpg
- Licence: Public domain (as stated on the file page)
- Licence tag: Public domain
- Photographer / author: Édouard Vuillard
- Why it fits: Painting: 'La Chambre rose' (The Pink Bedroom), by Édouard Vuillard — a whole room in pink (painting, not a photograph).

### C-49.2 — Cozy Minimalist Living Room with Sofa and Decor

- Source: Pexels
- Source page: https://www.pexels.com/photo/cozy-minimalist-living-room-with-sofa-and-decor-30330475/
- Direct image URL: https://images.pexels.com/photos/30330475/pexels-photo-30330475.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-49/C-49.2.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: SlipcoverKAS.COM
- Why it fits: Bright, minimalist living room with a white sofa — soft, light, gentle room.

### C-49.3 — Yellow Drawing Room at Tatton Hall-geograph-3983431.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AYellow_Drawing_Room_at_Tatton_Hall-geograph-3983431.jpg
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/4/46/Yellow_Drawing_Room_at_Tatton_Hall-geograph-3983431.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled
- Local file: images/colours/C-49/C-49.3.jpg
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: David Dixon
- Why it fits: Yellow Drawing Room at Tatton Hall — historic yellow room (photograph of a real room).

---

## C-50 — Emotion — dramatic [1.7 · colour & emotion]

Contrast: Moody black-and-white room and two full red walls — dark and bold.

### C-50.1 — Moody Black and White Interior Home Scene

- Source: Pexels
- Source page: https://www.pexels.com/photo/moody-black-and-white-interior-home-scene-33657573/
- Direct image URL: https://images.pexels.com/photos/33657573/pexels-photo-33657573.jpeg?auto=compress&w=1260&h=750&dpr=1
- Local file: images/colours/C-50/C-50.1.jpg
- Licence: Pexels Licence (Free, as shown on the source page)
- Licence tag: Pexels
- Photographer / author: Iman Gholamiyan
- Why it fits: Black-and-white living room with window and curtains — dark, moody, dramatic.

### C-50.2 — HKCEC 灣仔 香港會議展覽中心 Wan Chai lobby interior 06 wall sculpture red May-2013.JPG

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3AHKCEC_%E7%81%A3%E4%BB%94_%E9%A6%99%E6%B8%AF%E6%9C%83%E8%AD%B0%E5%B1%95%E8%A6%BD%E4%B8%AD%E5%BF%83_Wan_Chai_lobby_interior_06_wall_sculpture_red_May-2013.JPG
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/HKCEC_%E7%81%A3%E4%BB%94_%E9%A6%99%E6%B8%AF%E6%9C%83%E8%AD%B0%E5%B1%95%E8%A6%BD%E4%B8%AD%E5%BF%83_Wan_Chai_lobby_interior_06_wall_sculpture_red_May-2013.JPG/960px-HKCEC_%E7%81%A3%E4%BB%94_%E9%A6%99%E6%B8%AF%E6%9C%83%E8%AD%B0%E5%B1%95%E8%A6%BD%E4%B8%AD%E5%BF%83_Wan_Chai_lobby_interior_06_wall_sculpture_red_May-2013.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-50/C-50.2.jpg
- Licence: CC BY-SA 3.0
- Licence tag: CC BY-SA 3.0
- Photographer / author: Woulaskewr
- Why it fits: Hong Kong Convention and Exhibition Centre lobby with a red wall sculpture — large-scale red wall.

### C-50.3 — Red Wing Shoes Museum - Wall of Fame.jpg

- Source: Wikimedia Commons
- Source page: https://commons.wikimedia.org/wiki/File%3ARed_Wing_Shoes_Museum_-_Wall_of_Fame.jpg
- Direct image URL: https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Red_Wing_Shoes_Museum_-_Wall_of_Fame.jpg/960px-Red_Wing_Shoes_Museum_-_Wall_of_Fame.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail
- Local file: images/colours/C-50/C-50.3.jpg
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: Myotus
- Why it fits: Wall of Fame at the Red Wing Shoes Museum — wall covered in red (full red wall).
