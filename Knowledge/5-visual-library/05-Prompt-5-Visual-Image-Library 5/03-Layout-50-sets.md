# Prompt 5 — Visual Image Library — Layout (Prompt 4 Category 2)

**File:** `05-Prompt-5-Visual-Image-Library/03-Layout-50-sets.md`
**Date:** 2026-12-03
**Research Agent — READ ONLY.** No posting, messaging or uploading. Links + metadata only; image binaries downloaded locally for the FIX pass (see FIX note below).

## Totals

- **Total sets found: 50 out of 50**
- **Total images verified: 100** (50 sets × 2 images each; every image has a verified source page + photographer + HEAD-verified direct image URL + local download — see FIX note)
- **Per-subcategory counts:**
  - 2.1 open vs closed — 7 sets (LA-01–LA-07)
  - 2.2 zoning — 7 sets (LA-08–LA-14)
  - 2.3 circulation — 7 sets (LA-15–LA-21)
  - 2.4 privacy vs openness — 7 sets (LA-22–LA-28)
  - 2.6 proportions / shape — 7 sets (LA-29–LA-35)
  - 2.7 furniture arrangement — 7 sets (LA-36–LA-42)
  - 2.8 small-space — 8 sets (LA-43–LA-50)
  - 2.5 adaptability — skipped, as instructed (question-only in Prompt 4, no picture set)
- **Sources:** Pexels (100 images). All Pexels photos are under the **Pexels Licence** (free to use; photographer credited on the source page).
- **No image is counted as Found unless its source page and photographer were verified** in a Pexels search result from pexels.com itself and/or by opening the Pexels photo page. One photo page was opened directly to confirm the licence/description/direct-image pattern (LA-02, image A).

## FIX note (2026-12-03, Layout FIX worker)

- **Dedupe:** 6 entries replaced 1-for-1 (LA-02 A, LA-08 A, LA-09 A, LA-22 B, LA-43 B, LA-48 A) — each old URL was also used in an earlier category (Colours keeps the first use). Replacements are new verified Pexels images in the same subcategory, not used anywhere else in the library. Full old → new log in `_FIX-Layout-report.md`.
- **Direct image URLs:** all 100 entries now carry a HEAD-verified `images.pexels.com` direct URL (`https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&w=1260&h=750&dpr=1`, HTTP 200 + `image/jpeg`). The one previously listed direct URL (LA-02 A) belonged to the deduped image and was replaced with the replacement's own verified direct URL.
- **Licence tag:** every entry (100/100) carries `Licence tag: Pexels`.
- **Downloads:** every image downloaded to `images/layout/<SET-ID>/<SET-ID>-1.jpg` / `-2.jpg` and verified with `file` as a JPEG image. See `_FIX-Layout-report.md` for Downloaded / Replaced / Failed counts.
- **Unsplash:** tried once via curl (search page + napi API) — blocked (Anubis bot-challenge page; official API returns 401 without a key). 0 Unsplash images added; none inserted into the 50 sets. Layout remains 50 sets / 100 images, all Pexels.
- **Counts unchanged:** 50 sets, 100 images.

## Method

1. Pexels photo searches via `browser.search` (`site:pexels.com photo …`), one search per contrast side (open-plan, separate dining room, hallway, small studio, room divider, glass partition, high ceiling, sofa/seating, small bedroom, etc.). Each search result gave the Pexels photo-page title, the photographer ("Photo by … on Pexels"), a description of what the photo shows, and the exact photo-page URL.
2. One Pexels photo page was opened with `browser.open` (original LA-02 image A, photo 6492403) to confirm the page shows photographer, "License / Free download", description, and a direct image URL in the page's Images footnote. (That image was later replaced in the FIX pass — dedupe, Colours keeps the first use — so photo 6492403 is no longer a Layout entry; see FIX note.)
3. Openverse API was also tried first (402 candidates fetched). It was **not** used for the final sets: its ranking mixed in many irrelevant Flickr titles (parks, gun shops, etc.) once a licence filter was applied, and after ~100 requests it began returning HTTP 401 (anonymous rate limit). The Openverse candidates already downloaded are kept only as a reserve pool in `/tmp/openverse_layout.json` / `/tmp/openverse_tagged.json` — none of them are counted here.
4. The `image-search` CLI was tried and rejected: it returned Pinterest, random blogs and AI-image sites with no verifiable licence — none of those results are used.
5. Unsplash `site:` searches returned no results, so no Unsplash images are included; Pexels alone supplied all 100 verified images. No Pinterest / Instagram / Google Images image is included.
6. **Direct image URL (FIX pass, 2026-12-03):** every entry now has a direct URL in the `images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&w=1260&h=750&dpr=1` pattern, each HEAD-checked with `curl -I` (HTTP 200 + `image/jpeg`, 1 retry) and then downloaded and verified with `file`. No direct URL is listed unless its HEAD check passed. The source-page link remains the verified route to each image.
7. Each set contrasts two clearly different layouts. No image is used in more than one set. Within a set, image A and image B are the two sides of the contrast named in the set title.
8. **Note on photographers:** many Pexels interior photos are by the same photographer, Max Vakhtbovych — that is what the Pexels search results returned for these queries; each photo is a different room/photo ID, and the photographer is credited exactly as shown on its source page.

## How to use (Prompt 3 rule)

50 sets is a **pool**. Default quiz session is 10–15 sets, not 50 in one sitting. Pick sets from across subcategories for a session; do not run all 50 at once.

---

## 2.1 Open vs closed — LA-01–LA-07

### LA-01 Open-plan living–dining vs separate dining room [2.1]
**Contrast:** one continuous open space vs a dining room on its own.

- **A — Open side**
  - Title: Interior of modern living room with dining area
  - Source page: https://www.pexels.com/photo/interior-of-modern-living-room-with-dining-area-7031874/
  - Direct image URL: https://images.pexels.com/photos/7031874/pexels-photo-7031874.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Bright, contemporary open-plan living and dining room in one undivided space — the "open" side of 2.1.
- **B — Closed / separate side**
  - Title: An Interior of a Dining Room
  - Source page: https://www.pexels.com/photo/an-interior-of-a-dining-room-5587943/
  - Direct image URL: https://images.pexels.com/photos/5587943/pexels-photo-5587943.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Get Lost Mike
  - Why it fits: A dining area on its own — wooden table and chairs under one light fixture, no living/kitchen space flowing into it — the "closed/separate" side of 2.1.

### LA-02 Open-plan living–dining vs vintage separate dining room [2.1]
**Contrast:** open-plan living–dining vs an enclosed, vintage dining room.

- **A — Open side**
  - Title: Dining Area in House Interior
  - Source page: https://www.pexels.com/photo/dining-area-in-house-interior-7601142/
  - Direct image URL: https://images.pexels.com/photos/7601142/pexels-photo-7601142.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Curtis Adams
  - Why it fits: Spacious and modern open-plan living and dining area with natural light and stylish furnishings — the "open" side of 2.1.
- **B — Closed / separate side**
  - Title: Vintage Wooden Dining Room Interior
  - Source page: https://www.pexels.com/photo/vintage-wooden-dining-room-interior-14968349/
  - Direct image URL: https://images.pexels.com/photos/14968349/pexels-photo-14968349.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Kader D. Kahraman
  - Why it fits: A nostalgic, enclosed dining room with vintage wooden walls and classic tableware — a room of its own, the "closed" side of 2.1.

### LA-03 Open-plan living–kitchen vs separate dining room in a house [2.1]
**Contrast:** kitchen + living in one open zone vs a dining room as its own room.

- **A — Open side**
  - Title: Interior of modern apartment with living room and kitchen zone
  - Source page: https://www.pexels.com/photo/interior-of-modern-apartment-with-living-room-and-kitchen-zone-7534270/
  - Direct image URL: https://images.pexels.com/photos/7534270/pexels-photo-7534270.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Stylish open-plan living room and kitchen with modern decor — living and kitchen share one space, the "open" side of 2.1.
- **B — Closed / separate side**
  - Title: The Interior of the Dining Room of a House
  - Source page: https://www.pexels.com/photo/the-interior-of-the-dining-room-of-a-house-12700442/
  - Direct image URL: https://images.pexels.com/photos/12700442/pexels-photo-12700442.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Curtis Adams
  - Why it fits: Stylish dining room as its own room — minimalist design, wooden table, modern lighting — the "separate" side of 2.1.

### LA-04 Open-plan sofa–kitchen vs classic separate dining room [2.1]
**Contrast:** sofa and kitchen side by side with no wall vs a self-contained dining room.

- **A — Open side**
  - Title: Room with sofa near kitchen and counter with chairs
  - Source page: https://www.pexels.com/photo/room-with-sofa-near-kitchen-and-counter-with-chairs-6782569/
  - Direct image URL: https://images.pexels.com/photos/6782569/pexels-photo-6782569.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Luxurious open-plan living room and kitchen — sofa, counter and chairs in one continuous space, the "open" side of 2.1.
- **B — Closed / separate side**
  - Title: An Interior of a Dining Room
  - Source page: https://www.pexels.com/photo/an-interior-of-a-dining-room-4469149/
  - Direct image URL: https://images.pexels.com/photos/4469149/pexels-photo-4469149.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Curtis Adams
  - Why it fits: Spacious dining room on its own, with a classic wooden cabinet and dining set under elegant lighting — the "separate" side of 2.1.

### LA-05 Open-plan kitchen–living vs cosy separate dining room [2.1]
**Contrast:** open kitchen–living flow vs a small, enclosed dining room.

- **A — Open side**
  - Title: Illuminated apartment with kitchen and living room with cozy couch
  - Source page: https://www.pexels.com/photo/illuminated-apartment-with-kitchen-and-living-room-with-cozy-couch-7166561/
  - Direct image URL: https://images.pexels.com/photos/7166561/pexels-photo-7166561.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: A stylish open-plan living room with a cozy modern kitchen layout in the same space — the "open" side of 2.1.
- **B — Closed / separate side**
  - Title: Cozy Dining Room Interior
  - Source page: https://www.pexels.com/photo/cozy-dining-room-interior-19438527/
  - Direct image URL: https://images.pexels.com/photos/19438527/pexels-photo-19438527.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Linn Htut
  - Why it fits: A cozy dining room in Kalaw, Myanmar, with soft lighting and rustic decor — a dining room as its own enclosed space, the "closed" side of 2.1.

### LA-06 Open-plan living with kitchen vs formal separate dining room [2.1]
**Contrast:** one open living–kitchen space vs a formal dining room set apart.

- **A — Open side**
  - Title: Interior of modern apartment with light walls and expensive furniture
  - Source page: https://www.pexels.com/photo/interior-of-modern-apartment-with-light-walls-and-expensive-furniture-6587899/
  - Direct image URL: https://images.pexels.com/photos/6587899/pexels-photo-6587899.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Elegant modern open-plan living room with luxury kitchen in the same space — the "open" side of 2.1.
- **B — Closed / separate side**
  - Title: Table and Chairs in Dining Room Interior
  - Source page: https://www.pexels.com/photo/table-and-chairs-in-dining-room-interior-7168110/
  - Direct image URL: https://images.pexels.com/photos/7168110/pexels-photo-7168110.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Curtis Adams
  - Why it fits: A sophisticated dining room on its own — round wooden table, metal chairs, elegant chandelier — the "separate" side of 2.1.

### LA-07 Open-plan kitchen–living vs vintage separate dining room [2.1]
**Contrast:** open kitchen–living vs a vintage dining room on its own.

- **A — Open side**
  - Title: Stylish interior of modern apartment with complete kitchen
  - Source page: https://www.pexels.com/photo/stylish-interior-of-modern-apartment-with-complete-kitchen-6782351/
  - Direct image URL: https://images.pexels.com/photos/6782351/pexels-photo-6782351.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Minimalist open-plan kitchen and living room with stylish decor and soft lighting in one space — the "open" side of 2.1.
- **B — Closed / separate side**
  - Title: Interior of classic dining room with wooden furniture
  - Source page: https://www.pexels.com/photo/interior-of-classic-dining-room-with-wooden-furniture-5824525
  - Direct image URL: https://images.pexels.com/photos/5824525/pexels-photo-5824525.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Charlotte May
  - Why it fits: Warm and inviting vintage dining room with mid-century furniture — a dining room as its own room, the "closed" side of 2.1.

---

## 2.3 Circulation — LA-15–LA-21

### LA-15 Dedicated hallway vs direct entry into open living space [2.3]
**Contrast:** a hallway you walk through vs stepping straight into the living room.

- **A — Dedicated circulation side**
  - Title: A Hallway at Home
  - Source page: https://www.pexels.com/photo/a-hallway-at-home-7746083/
  - Direct image URL: https://images.pexels.com/photos/7746083/pexels-photo-7746083.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Spacious hallway with grey walls, wooden doors and white hangers, leading into a modern room — a dedicated circulation space, the "hallway" side of 2.3.
- **B — No dedicated hallway side**
  - Title: New spacious room in contemporary apartment
  - Source page: https://www.pexels.com/photo/new-spacious-room-in-contemporary-apartment-7040700/
  - Direct image URL: https://images.pexels.com/photos/7040700/pexels-photo-7040700.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Cozy, stylish living room with an open-plan kitchen layout — the room itself is the circulation, with no hallway in between, the "open flow" side of 2.3.

### LA-16 Bright minimal hallway vs open-plan living–kitchen [2.3]
**Contrast:** a clear hallway route vs open-plan movement through the living area.

- **A — Dedicated circulation side**
  - Title: Interior of light hall in apartment
  - Source page: https://www.pexels.com/photo/interior-of-light-hall-in-apartment-6447394/
  - Direct image URL: https://images.pexels.com/photos/6447394/pexels-photo-6447394.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Bright, clean, minimalistic hallway interior with stylish decor and wooden flooring — a distinct route through the home, the "hallway" side of 2.3.
- **B — No dedicated hallway side**
  - Title: A Clean Open Plan Interior Design
  - Source page: https://www.pexels.com/photo/a-clean-open-plan-interior-design-8135496/
  - Direct image URL: https://images.pexels.com/photos/8135496/pexels-photo-8135496.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Luxurious open-plan living room — movement runs straight through the living space with no corridor, the "open flow" side of 2.3.

### LA-17 Wood-panelled hallway vs open living room with kitchen [2.3]
**Contrast:** an enclosed hallway vs living/kitchen space you cross directly.

- **A — Dedicated circulation side**
  - Title: A Hallway Inside a Home
  - Source page: https://www.pexels.com/photo/a-hallway-inside-a-home-7045321/
  - Direct image URL: https://images.pexels.com/photos/7045321/pexels-photo-7045321.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Sleek modern hallway with wood panelling and minimalist design — a separate passage, the "hallway" side of 2.3.
- **B — No dedicated hallway side**
  - Title: House interior with kitchen near couch and chairs with counter
  - Source page: https://www.pexels.com/photo/house-interior-with-kitchen-near-couch-and-chairs-with-counter-6782581/
  - Direct image URL: https://images.pexels.com/photos/6782581/pexels-photo-6782581.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Bright, contemporary apartment interior with an open-plan kitchen and living area — you move through the living area itself, the "open flow" side of 2.3.

### LA-18 Marble corridor vs open-plan living–dining [2.3]
**Contrast:** a formal corridor vs one open living–dining space.

- **A — Dedicated circulation side**
  - Title: Modern corridor interior with entrance door and mirror at home
  - Source page: https://www.pexels.com/photo/modern-corridor-interior-with-entrance-door-and-mirror-at-home-6987715/
  - Direct image URL: https://images.pexels.com/photos/6987715/pexels-photo-6987715.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Contemporary hallway with marble flooring, mirror decor and a view into the kitchen — a defined corridor, the "hallway" side of 2.3.
- **B — No dedicated hallway side**
  - Title: Contemporary kitchen and living room in stylish apartment
  - Source page: https://www.pexels.com/photo/contemporary-kitchen-and-living-room-in-stylish-apartment-7214447/
  - Direct image URL: https://images.pexels.com/photos/7214447/pexels-photo-7214447.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Stylish modern open-plan living area with kitchen — no corridor separates the spaces, the "open flow" side of 2.3.

### LA-19 Classic hallway with mirrored closet vs open studio living [2.3]
**Contrast:** a hallway that organises the route vs a studio where living space is the route.

- **A — Dedicated circulation side**
  - Title: Hallway of classic styled apartment with white furniture and mirror
  - Source page: https://www.pexels.com/photo/hallway-of-classic-styled-apartment-with-white-furniture-and-mirror-7166550/
  - Direct image URL: https://images.pexels.com/photos/7166550/pexels-photo-7166550.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: A spacious, contemporary hallway featuring a mirrored closet and stylish decor — a dedicated passage, the "hallway" side of 2.3.
- **B — No dedicated hallway side**
  - Title: Studio interior with sofa near table and kitchen
  - Source page: https://www.pexels.com/photo/studio-interior-with-sofa-near-table-and-kitchen-6782346/
  - Direct image URL: https://images.pexels.com/photos/6782346/pexels-photo-6782346.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Bright, spacious modern living room with open-plan kitchen — a studio with no hallway at all, the "open flow" side of 2.3.

### LA-20 Hallway with cabinet and plant vs zoned studio interior [2.3]
**Contrast:** a narrow hallway route vs a studio interior you cross in the open.

- **A — Dedicated circulation side**
  - Title: Hallway interior with cabinet and potted plant near door
  - Source page: https://www.pexels.com/photo/hallway-interior-with-cabinet-and-potted-plant-near-door-6758785/
  - Direct image URL: https://images.pexels.com/photos/6758785/pexels-photo-6758785.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: A sleek hallway design with wooden cabinets and a potted plant — a clear, narrow circulation route, the "hallway" side of 2.3.
- **B — No dedicated hallway side**
  - Title: Interior of studio with dining and living zone near kitchen
  - Source page: https://www.pexels.com/photo/interior-of-studio-with-dining-and-living-zone-near-kitchen-6238683/
  - Direct image URL: https://images.pexels.com/photos/6238683/pexels-photo-6238683.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Warm, inviting studio interior with dining and living zones near the kitchen — movement is through the zones, not a hallway, the "open flow" side of 2.3.

### LA-21 Empty corridor vs stylish studio apartment [2.3]
**Contrast:** an empty corridor vs a studio where the whole room is the route.

- **A — Dedicated circulation side**
  - Title: Empty corridor with light walls and decorative mirror in apartment
  - Source page: https://www.pexels.com/photo/empty-corridor-with-light-walls-and-decorative-mirror-in-apartment-6758526/
  - Direct image URL: https://images.pexels.com/photos/6758526/pexels-photo-6758526.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Stylish hallway with geometric tiles, black door and large decorative mirror — a corridor as a space in its own right, the "hallway" side of 2.3.
- **B — No dedicated hallway side**
  - Title: Interior of stylish studio apartment with kitchen and living room
  - Source page: https://www.pexels.com/photo/interior-of-stylish-studio-apartment-with-kitchen-and-living-room-6265837/
  - Direct image URL: https://images.pexels.com/photos/6265837/pexels-photo-6265837.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Spacious, stylish modern kitchen and living room interior in a studio — no hallway, the "open flow" side of 2.3.

---

## 2.2 Zoning — LA-08–LA-14

### LA-08 Zoned by rug and seating group vs single undivided living room [2.2]
**Contrast:** a zone marked out by rug + grouped seats vs one living room with no marked zone.

- **A — Zoned side**
  - Title: Armchairs, Table and Carpet in Living Room
  - Source page: https://www.pexels.com/photo/armchairs-table-and-carpet-in-living-room-19724754/
  - Direct image URL: https://images.pexels.com/photos/19724754/pexels-photo-19724754.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Dilan Ceviz
  - Why it fits: A stylish living room featuring armchairs, a patterned rug, and an art piece under warm lighting — the rug + armchairs mark a seating zone, the "zoned" side of 2.2.
- **B — Unzoned side**
  - Title: Interior Design of Room
  - Source page: https://www.pexels.com/photo/interior-design-of-room-8092175/
  - Direct image URL: https://images.pexels.com/photos/8092175/pexels-photo-8092175.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Spacious living room with vintage armchairs and elegant decor, shown as one single room with no rug or group marking a separate zone — the "unzoned" side of 2.2.

### LA-09 Zoned by rug vs single open living room [2.2]
**Contrast:** rug-defined seating zone vs a living room with no zone marked.

- **A — Zoned side**
  - Title: Elegant Vintage Interior with Green Velvet Sofa
  - Source page: https://www.pexels.com/photo/elegant-vintage-interior-with-green-velvet-sofa-33052477/
  - Direct image URL: https://images.pexels.com/photos/33052477/pexels-photo-33052477.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Busenur Demirkan
  - Why it fits: A cozy interior featuring a green velvet sofa, houseplant, and classic rug — the rug gathers the seats into one zone, the "zoned" side of 2.2.
- **B — Unzoned side**
  - Title: Modern Design of an Apartment Flat
  - Source page: https://www.pexels.com/photo/modern-design-of-an-apartment-flat-6580396/
  - Direct image URL: https://images.pexels.com/photos/6580396/pexels-photo-6580396.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Stylishly designed living room with luxurious elements and modern decor, shown as one undifferentiated room — the "unzoned" side of 2.2.

### LA-10 Seating grouped around a coffee table vs single living room [2.2]
**Contrast:** a zone formed around a coffee table vs a living room with no grouped zone.

- **A — Zoned side**
  - Title: Armchairs and a Sofa Around a Coffee Table
  - Source page: https://www.pexels.com/photo/armchairs-and-a-sofa-around-a-coffee-table-8186504/
  - Direct image URL: https://images.pexels.com/photos/8186504/pexels-photo-8186504.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Curtis Adams
  - Why it fits: Beautiful living room with leather armchairs and a sofa arranged around a coffee table — the table group forms a clear zone, the "zoned" side of 2.2.
- **B — Unzoned side**
  - Title: Stylish living room with expensive furniture in luxury apartment
  - Source page: https://www.pexels.com/photo/stylish-living-room-with-expensive-furniture-in-luxury-apartment-7545776/
  - Direct image URL: https://images.pexels.com/photos/7545776/pexels-photo-7545776.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Stylish living room with modern furniture and chic decor, shown as one open room with no separate zone marked — the "unzoned" side of 2.2.

### LA-11 Zoned by seating + bookshelf vs single living room [2.2]
**Contrast:** a seating zone with a bookshelf behind it vs a living room with no zone.

- **A — Zoned side**
  - Title: Sofa, Armchairs and Bookshelf in Room
  - Source page: https://www.pexels.com/photo/sofa-armchairs-and-bookshelf-in-room-16501330/
  - Direct image URL: https://images.pexels.com/photos/16501330/pexels-photo-16501330.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Curtis Adams
  - Why it fits: A modern living room with a large bookshelf and cozy seating — the bookshelf + seats form a distinct zone, the "zoned" side of 2.2.
- **B — Unzoned side**
  - Title: Cozy living room interior with wooden furniture and comfy couch
  - Source page: https://www.pexels.com/photo/cozy-living-room-interior-with-wooden-furniture-and-comfy-couch-6636320/
  - Direct image URL: https://images.pexels.com/photos/6636320/pexels-photo-6636320.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Contemporary living room with a marble accent wall and modern decor, shown as one room with no zone marked — the "unzoned" side of 2.2.

### LA-12 TV + armchair zone vs single rustic living room [2.2]
**Contrast:** a TV/armchair zone vs a living room with no separate zone.

- **A — Zoned side**
  - Title: Living room with couch and table near armchairs and TV
  - Source page: https://www.pexels.com/photo/living-room-with-couch-and-table-near-armchairs-and-tv-6758778/
  - Direct image URL: https://images.pexels.com/photos/6758778/pexels-photo-6758778.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: A modern living room with a TV, armchair and stylish furniture grouped in a spacious setting — the TV + seats form a zone, the "zoned" side of 2.2.
- **B — Unzoned side**
  - Title: Cozy Rustic Living Room Interior Design
  - Source page: https://www.pexels.com/photo/cozy-rustic-living-room-interior-design-7746476/
  - Direct image URL: https://images.pexels.com/photos/7746476/pexels-photo-7746476.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Warm and inviting living room with rustic decor and natural materials, shown as one room with no zone marked — the "unzoned" side of 2.2.

### LA-13 Coffee-table seating zone vs single living room with fireplace [2.2]
**Contrast:** seats grouped at a coffee table vs a living room shown as one space.

- **A — Zoned side**
  - Title: Brown Leather Armchair and Sofa by the Coffee Table
  - Source page: https://www.pexels.com/photo/brown-leather-armchair-and-sofa-by-the-coffee-table-17277296/
  - Direct image URL: https://images.pexels.com/photos/17277296/pexels-photo-17277296.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Merve Nur Türker
  - Why it fits: Stylish living room with brown leather seating grouped by the coffee table — the table group marks a zone, the "zoned" side of 2.2.
- **B — Unzoned side**
  - Title: The Interior of a Living Room of a House
  - Source page: https://www.pexels.com/photo/the-interior-of-a-living-room-of-a-house-7027771/
  - Direct image URL: https://images.pexels.com/photos/7027771/pexels-photo-7027771.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Curtis Adams
  - Why it fits: Elegant and cozy living room with a fireplace and modern decor, shown as one single room with no zone marked — the "unzoned" side of 2.2.

### LA-14 Armchair + sofa zone vs open living–kitchen [2.2]
**Contrast:** a seating zone vs living and kitchen flowing together with no zone.

- **A — Zoned side**
  - Title: Furniture in a Cozy Living Room
  - Source page: https://www.pexels.com/photo/furniture-in-a-cozy-living-room-15794320/
  - Direct image URL: https://images.pexels.com/photos/15794320/pexels-photo-15794320.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Jan van der Wolf
  - Why it fits: Warm rustic living room with stone walls, wooden beams, armchairs and a sofa grouped together — the seating group forms a zone, the "zoned" side of 2.2.
- **B — Unzoned side**
  - Title: Living Room and Kitchen Interior Design
  - Source page: https://www.pexels.com/photo/living-room-and-kitchen-interior-design-6510940/
  - Direct image URL: https://images.pexels.com/photos/6510940/pexels-photo-6510940.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Curtis Adams
  - Why it fits: Sleek modern kitchen and cozy living room with upscale interior design, flowing together with no zone marked between them — the "unzoned" side of 2.2.

---

## 2.4 Privacy vs openness — LA-22–LA-28

### LA-22 Glass partition vs glass wall to the garden [2.4]
**Contrast:** a glass screen that divides inside vs glass that opens the room to outside.

- **A — Private / divided side**
  - Title: Room interior with glass wall at home
  - Source page: https://www.pexels.com/photo/room-interior-with-glass-wall-at-home-6436749/
  - Direct image URL: https://images.pexels.com/photos/6436749/pexels-photo-6436749.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Stylish room featuring a glass partition, modern furniture and artistic decor — the partition divides the space while letting light through, the "privacy" side of 2.4.
- **B — Open side**
  - Title: A Living Room with a Big Glass Window
  - Source page: https://www.pexels.com/photo/a-living-room-with-a-big-glass-window-5105918/
  - Direct image URL: https://images.pexels.com/photos/5105918/pexels-photo-5105918.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Diego Concepción
  - Why it fits: Modern living room interior featuring large windows and a lush jungle view — open to the outside through glass, the "openness" side of 2.4.

### LA-23 Bedroom behind glass partition vs open living room with plants [2.4]
**Contrast:** a bedroom kept separate by glass vs a living room open to light and plants.

- **A — Private / divided side**
  - Title: Bedroom and living room interiors at home
  - Source page: https://www.pexels.com/photo/bedroom-and-living-room-interiors-at-home-6436775/
  - Direct image URL: https://images.pexels.com/photos/6436775/pexels-photo-6436775.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Contemporary minimalist bedroom featuring a glass partition — the bedroom is divided off from the living room, the "privacy" side of 2.4.
- **B — Open side**
  - Title: Interior of modern living room with glass wall
  - Source page: https://www.pexels.com/photo/interior-of-modern-living-room-with-glass-wall-5490295/
  - Direct image URL: https://images.pexels.com/photos/5490295/pexels-photo-5490295.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Rachel Claire
  - Why it fits: Spacious modern living room with lush plants and natural light — open and undivided, the "openness" side of 2.4.

### LA-24 Bedroom divided by glass vs living room open to the garden [2.4]
**Contrast:** a bedroom screened off vs a living room open to the garden.

- **A — Private / divided side**
  - Title: Contemporary bedroom interior against living room at home
  - Source page: https://www.pexels.com/photo/contemporary-bedroom-interior-against-living-room-at-home-6980671/
  - Direct image URL: https://images.pexels.com/photos/6980671/pexels-photo-6980671.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Spacious bedroom with modern furnishings, cozy lighting and a glass partition — the bedroom is set apart from the living room, the "privacy" side of 2.4.
- **B — Open side**
  - Title: A Cozy Living Room with Glass Wall
  - Source page: https://www.pexels.com/photo/a-cozy-living-room-with-glass-wall-6699791/
  - Direct image URL: https://images.pexels.com/photos/6699791/pexels-photo-6699791.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Huy Quang Nguyễn
  - Why it fits: Stylish living room with elegant decor and a garden view — open to the outside through glass, the "openness" side of 2.4.

### LA-25 Glass doors dividing a room vs living room open to the view [2.4]
**Contrast:** glass doors that can close a room off vs a room open to the scenery.

- **A — Private / divided side**
  - Title: Glass Door in Room
  - Source page: https://www.pexels.com/photo/glass-door-in-room-8092202/
  - Direct image URL: https://images.pexels.com/photos/8092202/pexels-photo-8092202.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Bright interior room with floor-to-ceiling glass doors and decorative shelves — the doors divide the room off, the "privacy" side of 2.4.
- **B — Open side**
  - Title: Modern room interior with glass wall in countryside house
  - Source page: https://www.pexels.com/photo/modern-room-interior-with-glass-wall-in-countryside-house-4906241/
  - Direct image URL: https://images.pexels.com/photos/4906241/pexels-photo-4906241.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Maria Orlova
  - Why it fits: Cozy contemporary living room with a fireplace and a scenic outdoor view through glass — open to the landscape, the "openness" side of 2.4.

### LA-26 Private bedroom vs sunlit open living room [2.4]
**Contrast:** a bedroom as a private room vs a living room open to sun and view.

- **A — Private / divided side**
  - Title: Cozy light interior of comfy bed and bedside table
  - Source page: https://www.pexels.com/photo/cozy-light-interior-of-comfy-bed-and-bedside-table-4440214/
  - Direct image URL: https://images.pexels.com/photos/4440214/pexels-photo-4440214.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Taryn Elliott
  - Why it fits: A cozy minimalist bedroom with a stylish nightstand — a private room of its own, the "privacy" side of 2.4.
- **B — Open side**
  - Title: Living Room with Glass Windows
  - Source page: https://www.pexels.com/photo/living-room-with-glass-windows-5490363/
  - Direct image URL: https://images.pexels.com/photos/5490363/pexels-photo-5490363.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Rachel Claire
  - Why it fits: A sunlit modern living room with a cozy sofa and a lush outdoor view — open and undivided, the "openness" side of 2.4.

### LA-27 Private bedroom vs cottage living room open through glass [2.4]
**Contrast:** a bedroom kept private vs a cottage living room open through a glass wall.

- **A — Private / divided side**
  - Title: Cozy Bedroom with Glass Window
  - Source page: https://www.pexels.com/photo/cozy-bedroom-with-glass-window-4740580/
  - Direct image URL: https://images.pexels.com/photos/4740580/pexels-photo-4740580.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Ksenia Chernaya
  - Why it fits: Bright and cozy bedroom interior with a bed and laptop — a private bedroom, the "privacy" side of 2.4.
- **B — Open side**
  - Title: Living room interior with furniture in modern cottage
  - Source page: https://www.pexels.com/photo/living-room-interior-with-furniture-in-modern-cottage-4906249/
  - Direct image URL: https://images.pexels.com/photos/4906249/pexels-photo-4906249.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Maria Orlova
  - Why it fits: Sunlit modern living room with a fireplace and a glass wall — open to light and view, the "openness" side of 2.4.

### LA-28 Small private bedroom vs living room open to the backyard [2.4]
**Contrast:** a small, private bedroom vs a living room open to the garden.

- **A — Private / divided side**
  - Title: Blue Blanket on the Bed
  - Source page: https://www.pexels.com/photo/blue-blanket-on-the-bed-11295825/
  - Direct image URL: https://images.pexels.com/photos/11295825/pexels-photo-11295825.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Vidal Balielo Jr.
  - Why it fits: A cozy, minimalist bedroom with a single bed and a small workspace — a private room, the "privacy" side of 2.4.
- **B — Open side**
  - Title: A Cozy Living Room with a Backyard View
  - Source page: https://www.pexels.com/photo/a-cozy-living-room-with-a-backyard-view-14645214/
  - Direct image URL: https://images.pexels.com/photos/14645214/pexels-photo-14645214.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: TONY BLACK
  - Why it fits: A warm and inviting living room with a large window overlooking a lush garden — open to the outside, the "openness" side of 2.4.

---

## 2.6 Proportions / shape — LA-29–LA-35

### LA-29 High-ceiling living room vs compact bedroom [2.6]
**Contrast:** tall, grand proportions vs a small, low, compact room.

- **A — Tall / grand side**
  - Title: Modern Living Room
  - Source page: https://www.pexels.com/photo/modern-living-room-9976124/
  - Direct image URL: https://images.pexels.com/photos/9976124/pexels-photo-9976124.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Jonathan Borba
  - Why it fits: Beautiful modern living room with high ceilings and neutral decor — tall proportions, the "grand" side of 2.6.
- **B — Low / compact side**
  - Title: Modern bedroom interior with mirror and carpet on floor
  - Source page: https://www.pexels.com/photo/modern-bedroom-interior-with-mirror-and-carpet-on-floor-4740489/
  - Direct image URL: https://images.pexels.com/photos/4740489/pexels-photo-4740489.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Ksenia Chernaya
  - Why it fits: A cozy bedroom with a wicker chair, tall mirror and indoor plant — a small, compact room, the "compact" side of 2.6.

### LA-30 High ceilings with chandeliers vs minimalist bedroom [2.6]
**Contrast:** a tall room with pendant chandeliers vs a low, plain bedroom.

- **A — Tall / grand side**
  - Title: Modern Luxury Living Room with Elegant Chandelier
  - Source page: https://www.pexels.com/photo/modern-luxury-living-room-with-elegant-chandelier-31737834/
  - Direct image URL: https://images.pexels.com/photos/31737834/pexels-photo-31737834.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Sharath G.
  - Why it fits: Spacious, modern living room with striking pendant chandeliers, elegant decor and high ceilings — tall proportions, the "grand" side of 2.6.
- **B — Low / compact side**
  - Title: Interior of Cozy Bedroom
  - Source page: https://www.pexels.com/photo/interior-of-cozy-bedroom-14101565/
  - Direct image URL: https://images.pexels.com/photos/14101565/pexels-photo-14101565.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Natalia Walusiak
  - Why it fits: A minimalist bedroom with a cozy bed and neutral decor — a small, low room, the "compact" side of 2.6.

### LA-31 Ornate high ceiling vs cosy bedroom corner [2.6]
**Contrast:** a grand, ornate ceiling vs a small bedroom corner.

- **A — Tall / grand side**
  - Title: Decorative Ceiling in Apartment
  - Source page: https://www.pexels.com/photo/decorative-ceiling-in-apartment-10779189/
  - Direct image URL: https://images.pexels.com/photos/10779189/pexels-photo-10779189.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Sami Abdullah
  - Why it fits: Luxurious Ottoman-style living room in Istanbul with an ornate ceiling — grand, tall proportions, the "grand" side of 2.6.
- **B — Low / compact side**
  - Title: Cozy Interior with Chair and Floral Arrangement
  - Source page: https://www.pexels.com/photo/cozy-interior-with-chair-and-floral-arrangement-37241447/
  - Direct image URL: https://images.pexels.com/photos/37241447/pexels-photo-37241447.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Huỳnh Như Mavi
  - Why it fits: Warm and cozy bedroom corner with a wooden chair, floral arrangement and lace curtains — a small, compact corner, the "compact" side of 2.6.

### LA-32 Ornate vintage ceiling vs bedroom with wood accent wall [2.6]
**Contrast:** a tall vintage room vs a compact modern bedroom.

- **A — Tall / grand side**
  - Title: Ornate Vintage Room with Intricate Ceiling
  - Source page: https://www.pexels.com/photo/ornate-vintage-room-with-intricate-ceiling-29651926/
  - Direct image URL: https://images.pexels.com/photos/29651926/pexels-photo-29651926.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Musa Ortaç
  - Why it fits: Elegant vintage room with an ornate ceiling and gold mirror — grand, tall proportions, the "grand" side of 2.6.
- **B — Low / compact side**
  - Title: Contemporary bedroom interior with bed against wooden wall
  - Source page: https://www.pexels.com/photo/contemporary-bedroom-interior-with-bed-against-wooden-wall-7045993/
  - Direct image URL: https://images.pexels.com/photos/7045993/pexels-photo-7045993.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Stylish minimalist bedroom with a wood accent wall and neutral decor — a compact room, the "compact" side of 2.6.

### LA-33 Wooden walls and ornate ceiling vs minimalist bedroom [2.6]
**Contrast:** a grand room with an ornate ceiling vs a plain, compact bedroom.

- **A — Tall / grand side**
  - Title: Living room with Wooden Walls and Ceiling with Ornate Design
  - Source page: https://www.pexels.com/photo/living-room-with-wooden-walls-and-ceiling-with-ornate-design-9420747/
  - Direct image URL: https://images.pexels.com/photos/9420747/pexels-photo-9420747.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Syed Qaarif Andrabi
  - Why it fits: Elegant living room with intricate wooden decor and ornate furnishings — a grand, tall room, the "grand" side of 2.6.
- **B — Low / compact side**
  - Title: Minimalist interior of cozy bedroom with white furniture and curtains
  - Source page: https://www.pexels.com/photo/minimalist-interior-of-cozy-bedroom-with-white-furniture-and-curtains-6956853/
  - Direct image URL: https://images.pexels.com/photos/6956853/pexels-photo-6956853.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Spacious and minimalist bedroom interior with gray bed linens — a compact bedroom, the "compact" side of 2.6.

### LA-34 Chandelier and detailed ceiling vs beige bedroom [2.6]
**Contrast:** a tall room under a detailed ceiling vs a low, compact bedroom.

- **A — Tall / grand side**
  - Title: Ornamented Chandelier and Ceiling in Room
  - Source page: https://www.pexels.com/photo/ornamented-chandelier-and-ceiling-in-room-15920000/
  - Direct image URL: https://images.pexels.com/photos/15920000/pexels-photo-15920000.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Şiyar AKBALIK
  - Why it fits: Elegant room in Üsküdar, Istanbul, with a luxurious chandelier against a detailed ceiling — grand proportions, the "grand" side of 2.6.
- **B — Low / compact side**
  - Title: Bedroom interior with comfy bed and bench
  - Source page: https://www.pexels.com/photo/bedroom-interior-with-comfy-bed-and-bench-7147299/
  - Direct image URL: https://images.pexels.com/photos/7147299/pexels-photo-7147299.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: A cozy and modern beige bedroom with elegant decor and furnishings — a compact room, the "compact" side of 2.6.

### LA-35 Bamboo-ceiling living room vs softly lit bedroom [2.6]
**Contrast:** a living room with a high, bamboo ceiling vs a small, softly lit bedroom.

- **A — Tall / grand side**
  - Title: Living room interior with furniture in house
  - Source page: https://www.pexels.com/photo/living-room-interior-with-furniture-in-house-4916192/
  - Direct image URL: https://images.pexels.com/photos/4916192/pexels-photo-4916192.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Maria Orlova
  - Why it fits: Warm rustic living room with a bamboo ceiling and elegant wooden furniture — a tall, airy room, the "grand" side of 2.6.
- **B — Low / compact side**
  - Title: Cozy room interior with soft bed and bedside table with flowers vases
  - Source page: https://www.pexels.com/photo/cozy-room-interior-with-soft-bed-and-bedside-table-with-flowers-vases-7166552/
  - Direct image URL: https://images.pexels.com/photos/7166552/pexels-photo-7166552.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Beautifully furnished bedroom with elegant decor, soft lighting and plush bedding — a small, compact room, the "compact" side of 2.6.

---

## 2.7 Furniture arrangement — LA-36–LA-42

### LA-36 Seats grouped around a fireplace vs one grey sofa [2.7]
**Contrast:** seating grouped around a fireplace focal point vs a single sofa as the main seat.

- **A — Grouped around a focal point**
  - Title: Stylish living room with fireplace and couches
  - Source page: https://www.pexels.com/photo/stylish-living-room-with-fireplace-and-couches-6301174/
  - Direct image URL: https://images.pexels.com/photos/6301174/pexels-photo-6301174.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Modern and cozy living room with couches arranged around a fireplace and chandelier — seating grouped around a focal point, the "grouped" side of 2.7.
- **B — Single sofa**
  - Title: Modern room interior with sofa at home
  - Source page: https://www.pexels.com/photo/modern-room-interior-with-sofa-at-home-6436741/
  - Direct image URL: https://images.pexels.com/photos/6436741/pexels-photo-6436741.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Contemporary living room with a gray sofa and pink cushions as the main seat — one sofa, the "single sofa" side of 2.7.

### LA-37 Seating around a brick fireplace vs one grey sofa [2.7]
**Contrast:** comfortable seating around a brick fireplace vs a single grey sofa.

- **A — Grouped around a focal point**
  - Title: A Contemporary Living Room with a Brick Framed Fireplace
  - Source page: https://www.pexels.com/photo/a-contemporary-living-room-with-a-brick-framed-fireplace-7027989/
  - Direct image URL: https://images.pexels.com/photos/7027989/pexels-photo-7027989.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Curtis Adams
  - Why it fits: Bright, elegant living room with a classic brick fireplace and comfortable seating arranged around it — the "grouped" side of 2.7.
- **B — Single sofa**
  - Title: Modern Minimalist Living Room Interior with Stylish Sofa
  - Source page: https://www.pexels.com/photo/modern-minimalist-living-room-interior-with-stylish-sofa-29252626/
  - Direct image URL: https://images.pexels.com/photos/29252626/pexels-photo-29252626.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Mateusz Pielech
  - Why it fits: Contemporary living room with a grey sofa, wooden accents and a woven lamp — one sofa as the main seat, the "single sofa" side of 2.7.

### LA-38 Seating with bookcases around a fireplace vs one green sofa [2.7]
**Contrast:** seating + bookcases around a fireplace vs a single green sofa.

- **A — Grouped around a focal point**
  - Title: A Living Room with a Gray Couch and a Fireplace
  - Source page: https://www.pexels.com/photo/a-living-room-with-a-gray-couch-and-a-fireplace-8583874/
  - Direct image URL: https://images.pexels.com/photos/8583874/pexels-photo-8583874.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Curtis Adams
  - Why it fits: Cozy living room with a fireplace, bookcases and comfortable seating grouped around the fireplace — the "grouped" side of 2.7.
- **B — Single sofa**
  - Title: Modern interior style with wooden floor and cozy sofa
  - Source page: https://www.pexels.com/photo/modern-interior-style-with-wooden-floor-and-cozy-sofa-3952034/
  - Direct image URL: https://images.pexels.com/photos/3952034/pexels-photo-3952034.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Ksenia Chernaya
  - Why it fits: A modern living room with a green sofa, plants and artistic decor — one sofa as the main seat, the "single sofa" side of 2.7.

### LA-39 Armchairs + bookshelves around a fireplace vs one beige sofa [2.7]
**Contrast:** armchairs grouped for reading around a fireplace vs a single beige sofa.

- **A — Grouped around a focal point**
  - Title: Cozy interior with bookshelves and fireplace
  - Source page: https://www.pexels.com/photo/cozy-interior-with-bookshelves-and-fireplace-4353719/
  - Direct image URL: https://images.pexels.com/photos/4353719/pexels-photo-4353719.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: ArtHouse Studio
  - Why it fits: Warm and cozy library living room with armchairs, bookshelves and a fireplace — seats grouped for reading around the fire, the "grouped" side of 2.7.
- **B — Single sofa**
  - Title: Sofa with cushions in living room
  - Source page: https://www.pexels.com/photo/sofa-with-cushions-in-living-room-5998023/
  - Direct image URL: https://images.pexels.com/photos/5998023/pexels-photo-5998023.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Stylish modern living room with a beige sofa and blue cushions — one sofa as the main seat, the "single sofa" side of 2.7.

### LA-40 Armchairs + red chair vs one beige sofa with pillows [2.7]
**Contrast:** several different chairs grouped together vs a single sofa.

- **A — Grouped around a focal point**
  - Title: Interior of modern living room in cozy apartment
  - Source page: https://www.pexels.com/photo/interior-of-modern-living-room-in-cozy-apartment-3965519/
  - Direct image URL: https://images.pexels.com/photos/3965519/pexels-photo-3965519.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Ksenia Chernaya
  - Why it fits: A contemporary living space with blue armchairs, a red chair and wooden furniture — several seats grouped together, the "grouped" side of 2.7.
- **B — Single sofa**
  - Title: Couch with pillows in living room
  - Source page: https://www.pexels.com/photo/couch-with-pillows-in-living-room-5998024/
  - Direct image URL: https://images.pexels.com/photos/5998024/pexels-photo-5998024.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Elegant modern living room with a beige sofa and blue cushions — one sofa as the main seat, the "single sofa" side of 2.7.

### LA-41 Seating around a stone fireplace vs one grey sofa [2.7]
**Contrast:** seating around a stone fireplace vs a single grey sofa with yellow cushions.

- **A — Grouped around a focal point**
  - Title: Fireplace in Home Cozy Living Room
  - Source page: https://www.pexels.com/photo/fireplace-in-home-cozy-living-room-6035360/
  - Direct image URL: https://images.pexels.com/photos/6035360/pexels-photo-6035360.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Curtis Adams
  - Why it fits: Warm and inviting living room with a stone fireplace and modern furniture arranged around it — the "grouped" side of 2.7.
- **B — Single sofa**
  - Title: Contemporary sofa with cushions in living room
  - Source page: https://www.pexels.com/photo/contemporary-sofa-with-cushions-in-living-room-7061404/
  - Direct image URL: https://images.pexels.com/photos/7061404/pexels-photo-7061404.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Contemporary living room with a gray sofa, yellow cushions and a cityscape artwork — one sofa as the main seat, the "single sofa" side of 2.7.

### LA-42 Cozy seating around a brick fireplace vs one sofa facing a TV [2.7]
**Contrast:** a cozy seating area around a fireplace vs a single sofa facing the TV.

- **A — Grouped around a focal point**
  - Title: A Home Interior
  - Source page: https://www.pexels.com/photo/a-home-interior-7746099/
  - Direct image URL: https://images.pexels.com/photos/7746099/pexels-photo-7746099.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Warm rustic living room with wooden walls, a brick fireplace and a cozy seating area — seats grouped around the fire, the "grouped" side of 2.7.
- **B — Single sofa**
  - Title: Contemporary apartment with cozy sofa and minimalist furniture
  - Source page: https://www.pexels.com/photo/contemporary-apartment-with-cozy-sofa-and-minimalist-furniture-6585764/
  - Direct image URL: https://images.pexels.com/photos/6585764/pexels-photo-6585764.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: A stylish living room with a modern sofa, TV and elegant lighting against a wood-panelled wall — one sofa facing the TV, the "single sofa" side of 2.7.

---

## 2.8 Small-space — LA-43–LA-50

### LA-43 Studio (all in one room) vs small living room [2.8]
**Contrast:** everything in one studio room vs a small living room on its own.

- **A — Studio side**
  - Title: Cozy Studio Apartment Design
  - Source page: https://www.pexels.com/photo/cozy-studio-apartment-design-8082559/
  - Direct image URL: https://images.pexels.com/photos/8082559/pexels-photo-8082559.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Stylish studio apartment with a modern open-plan living room and kitchen — all functions in one small room, the "studio" side of 2.8.
- **B — Small living room side**
  - Title: Bright Interior with a Gray Sofa and a Wooden Coffee Table
  - Source page: https://www.pexels.com/photo/bright-interior-with-a-gray-sofa-and-a-wooden-coffee-table-19966793/
  - Direct image URL: https://images.pexels.com/photos/19966793/pexels-photo-19966793.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Alex Tyson
  - Why it fits: A cozy and modern living room featuring a grey sofa and wooden coffee table — a small living room on its own, the "small living room" side of 2.8.

### LA-44 Small studio kitchen vs small living room with TV [2.8]
**Contrast:** a studio where the kitchen is in the living space vs a small living room.

- **A — Studio side**
  - Title: Interior Design of Small Studio Apartment
  - Source page: https://www.pexels.com/photo/interior-design-of-small-studio-apartment-6969987/
  - Direct image URL: https://images.pexels.com/photos/6969987/pexels-photo-6969987.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Modern kitchen with a brick wall and minimalist furniture in a cozy (small) apartment — kitchen and living in one small space, the "studio" side of 2.8.
- **B — Small living room side**
  - Title: Cozy living room with sofas and TV set
  - Source page: https://www.pexels.com/photo/cozy-living-room-with-sofas-and-tv-set-6316065/
  - Direct image URL: https://images.pexels.com/photos/6316065/pexels-photo-6316065.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Contemporary living room with sleek furniture and a TV in a modern apartment — a compact living room, the "small living room" side of 2.8.

### LA-45 Studio living + bedroom in one vs small living room with chairs [2.8]
**Contrast:** living and sleeping in one studio vs a small living room.

- **A — Studio side**
  - Title: Interior of modern minimalist studio apartment with living room and bedroom
  - Source page: https://www.pexels.com/photo/interior-of-modern-minimalist-studio-apartment-with-living-room-and-bedroom-7060814/
  - Direct image URL: https://images.pexels.com/photos/7060814/pexels-photo-7060814.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Bright, stylish living room in a studio where living room and bedroom share one space — the "studio" side of 2.8.
- **B — Small living room side**
  - Title: Room with chairs and table next to sofa and TV
  - Source page: https://www.pexels.com/photo/room-with-chairs-and-table-next-to-sofa-and-tv-6782435/
  - Direct image URL: https://images.pexels.com/photos/6782435/pexels-photo-6782435.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Contemporary living room with sleek furniture and natural lighting — a compact living room, the "small living room" side of 2.8.

### LA-46 Open-plan studio flat vs cosy small living room [2.8]
**Contrast:** a bright open-plan studio vs a cosy small living room.

- **A — Studio side**
  - Title: Modern flat with cozy bed and loft style lamp
  - Source page: https://www.pexels.com/photo/modern-flat-with-cozy-bed-and-loft-style-lamp-6782426/
  - Direct image URL: https://images.pexels.com/photos/6782426/pexels-photo-6782426.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Bright and cozy open-plan studio apartment with modern decor and natural lighting — bed and living in one small flat, the "studio" side of 2.8.
- **B — Small living room side**
  - Title: Comfortable sofa and modern TV in cozy living room with wooden walls
  - Source page: https://www.pexels.com/photo/comfortable-sofa-and-modern-tv-in-cozy-living-room-with-wooden-walls-7031712/
  - Direct image URL: https://images.pexels.com/photos/7031712/pexels-photo-7031712.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Stylish living room with modern furniture and natural lighting in a cozy apartment setting — a small living room, the "small living room" side of 2.8.

### LA-47 Small apartment kitchen + seating vs small living room + kitchen [2.8]
**Contrast:** a small apartment where kitchen and seating share one room vs a compact living room joined to a kitchen.

- **A — Studio side**
  - Title: Interior of a Small Apartment
  - Source page: https://www.pexels.com/photo/interior-of-a-small-apartment-18071863/
  - Direct image URL: https://images.pexels.com/photos/18071863/pexels-photo-18071863.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Jaycee300s
  - Why it fits: Cozy modern kitchen with appliances and a seating area in a minimalist apartment — everything in one small space, the "studio" side of 2.8.
- **B — Small living room side**
  - Title: Modern apartment with kitchen and couch
  - Source page: https://www.pexels.com/photo/modern-apartment-with-kitchen-and-couch-6523302/
  - Direct image URL: https://images.pexels.com/photos/6523302/pexels-photo-6523302.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Bright and spacious modern living room seamlessly integrated with a minimalist kitchen — a compact living–kitchen, the "small living room" side of 2.8.

### LA-48 Studio with sofa and counter vs bright small living room [2.8]
**Contrast:** a studio living room with a kitchen counter vs a bright small living room.

- **A — Studio side**
  - Title: Contemporary apartment with kitchen living room and dining zone
  - Source page: https://www.pexels.com/photo/contemporary-apartment-with-kitchen-living-room-and-dining-zone-7019016/
  - Direct image URL: https://images.pexels.com/photos/7019016/pexels-photo-7019016.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Contemporary studio apartment with chic interior design and minimalist decor — living, kitchen and dining zones in one small studio room, the "studio" side of 2.8.
- **B — Small living room side**
  - Title: A Living Room in an Apartment
  - Source page: https://www.pexels.com/photo/a-living-room-in-an-apartment-18470953/
  - Direct image URL: https://images.pexels.com/photos/18470953/pexels-photo-18470953.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Alan Antony
  - Why it fits: Bright and spacious modern living room with beige furniture and green plant decor — a small apartment living room, the "small living room" side of 2.8.

### LA-49 Studio with bedroom + dining zones vs empty small living room [2.8]
**Contrast:** a studio fitting bedroom, dining and living in one room vs a small empty living room.

- **A — Studio side**
  - Title: Classic interior of light studio apartment with bedroom and dining zone
  - Source page: https://www.pexels.com/photo/classic-interior-of-light-studio-apartment-with-bedroom-and-dining-zone-7195595/
  - Direct image URL: https://images.pexels.com/photos/7195595/pexels-photo-7195595.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: A stylish modern living area with green velvet chairs in a studio that also holds the bedroom and dining zone — the "studio" side of 2.8.
- **B — Small living room side**
  - Title: Empty Living Room in Apartment
  - Source page: https://www.pexels.com/photo/empty-living-room-in-apartment-10827192/
  - Direct image URL: https://images.pexels.com/photos/10827192/pexels-photo-10827192.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Curtis Adams
  - Why it fits: Spacious empty apartment featuring a modern kitchen and hardwood floors — a small flat's living room, empty, the "small living room" side of 2.8.

### LA-50 Open-concept studio vs unfurnished small apartment [2.8]
**Contrast:** a finished open-concept studio vs a small unfurnished apartment.

- **A — Studio side**
  - Title: Stylish interior of studio apartment with kitchen and living room
  - Source page: https://www.pexels.com/photo/stylish-interior-of-studio-apartment-with-kitchen-and-living-room-6585626/
  - Direct image URL: https://images.pexels.com/photos/6585626/pexels-photo-6585626.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Elegant and stylish open-concept living room and kitchen with modern furniture and lighting — a finished small studio, the "studio" side of 2.8.
- **B — Small living room side**
  - Title: Unfurnished White and Brown Apartment
  - Source page: https://www.pexels.com/photo/unfurnished-white-and-brown-apartment-10043102/
  - Direct image URL: https://images.pexels.com/photos/10043102/pexels-photo-10043102.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Gustavo Galeano Maz
  - Why it fits: Bright minimalist living space with wooden flooring and glass doors leading outside — a small unfurnished apartment, the "small living room" side of 2.8.

---

## Gaps, limits and honest notes

- **All 50 sets reached (50/50), 100 images verified.** No subcategory fell short of its target (2.1: 7, 2.2: 7, 2.3: 7, 2.4: 7, 2.6: 7, 2.7: 7, 2.8: 8).
- **2.5 adaptability:** skipped as instructed — question-only in Prompt 4, no picture set.
- **Single-source concentration:** all 100 images are Pexels (Pexels Licence). Unsplash `site:` searches returned no results, so no Unsplash images could be verified in this run; Wikimedia Commons was tested and works, but its interiors for these queries were mostly historic houses, so it was not used for the final sets. If the parent wants Unsplash/Wikimedia diversity, that is a follow-up job, not a gap in the 50-set count.
- **Photographer concentration:** most Pexels interior photos returned by search are by Max Vakhtbovych. Each photo is a different room/photo ID and is credited exactly as shown on its Pexels page. This is a property of Pexels search results for these queries, not a selection choice to favour one photographer.
- **Direct image URLs (superseded by the FIX pass, 2026-12-03):** originally only LA-02 image A had a direct image URL. After the FIX pass, all 100 entries have a HEAD-verified `images.pexels.com` direct URL and a local download in `images/layout/` — see the FIX note at the top of this file and `_FIX-Layout-report.md`.
- **Images excluded as NOT VERIFIED (not counted):** Pexels search results where the snippet did not name a photographer (e.g. "Free to use" with no "Photo by …" line) were not used, even when the photo looked relevant. Openverse candidates (402 downloaded) were not used at all, for the relevance/rate-limit reasons in Method. No Pinterest, Instagram or Google Images image is included.
- **Contrast wording:** "why it fits" is based on the Pexels page title + description as returned by pexels.com search (and, for LA-02 image A, the opened page). No image was visually inspected beyond that text; the quiz builder should eyeball each pair before use, as the descriptions — not a visual check by this agent — are what the contrast labels rest on.
- **Licence note:** Pexels Licence allows free use without attribution, but photographers are credited here on every image as good practice and as required by this brief.

## Audit checklist (for the parent / next agent)

- [ ] Count sets: LA-01–LA-50 = 50; images: 100 (2 per set).
- [ ] Check no photo-page URL is repeated across sets (each Pexels photo ID used once).
- [ ] Spot-check 3–5 source pages open and show the named photographer.
- [ ] Before quiz use, eyeball each pair for a clear visible contrast.
