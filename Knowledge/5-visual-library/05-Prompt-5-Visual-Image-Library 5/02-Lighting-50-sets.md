# Prompt 5 — Visual Image Library: Lighting (Prompt 4 Category 3)

Date: 2026-12-03. Research Agent, READ ONLY. Category: **Lighting only** — Prompt 4 Cat 3. Do not mix with Prompts 1–4 or other Prompt 5 categories.

## Totals

- **Sets found: 50 / 50**
- **Images verified: 142** (every image below has a verified source page, licence and photographer/author; nothing unverified is counted)
- Per-subcategory sets:
  - 3.1 daylight: 7 sets
  - 3.2 warm vs cool white: 6 sets
  - 3.3 ambient: 6 sets
  - 3.4 wall: 6 sets
  - 3.5 task: 6 sets
  - 3.6 high ceiling: 7 sets
  - 3.7 low ceiling: 6 sets
  - 3.8 mood / circadian: 6 sets
- By source (images): Openverse (via flickr): 31, Openverse (via stocksnap): 1, Openverse (via wikimedia): 4, Openverse (via wordpress): 1, Pexels: 98, Wikimedia Commons: 7


## FIX log — 2026-12-03 (Lighting only)

- 7 replacements, all 1-for-1, total stays 50 sets / 142 images.
- DEDUPE (Colours keeps first use): L-06 #2 `bright-modern-living-room-with-neutral-tones-37184169` → `living-room-with-natural-light-from-the-window-7546721` (Max Vakhtbovych, Pexels); L-16 #2 `interior-of-light-elegant-bedroom-6207819` → `cozy-bedroom-interior-with-warm-lighting-36639777` (Novirina, Pexels); L-46 #3 `candles-on-table-in-dark-room-with-retro-interior-design-6715111` → `cozy-apartment-with-burning-candles-and-potted-plants-6044302` (Skylar Kang, Pexels).
- WEAK SETS: L-25 #1 jail-cell wall lamp → `bedroom-plant-pot-morning-4045547` (cottonbro studio, Pexels — domestic bedroom wall lamp). L-43 #2 plain small bedroom → `green-painted-wood-interior-ceiling-and-wall-with-glass-windows-design-6485905` (Charl Durand, Pexels — low-angle attic with skylights). L-44 #2 nightlight → `Attic bedroom` (felibrilu, Openverse/Flickr, CC BY-NC 2.0 — sloping ceilings, visually checked; licence changed from CC BY-ND 2.0). L-49 #2 candlelit living room → `Bedroom Window Sunrise` (ex_magician, Openverse/Flickr, CC BY 2.0 — morning sunlight through a bedroom window, visually checked; licence changed from CC BY-NC-ND 2.0).
- DIRECT URLS + DOWNLOADS: all 142 direct URLs HEAD-checked (200 + image/jpeg), all 142 binaries downloaded to `images/lighting/<SET-ID>/` and verified as JPEG with `file`. Downloaded 142 / Replaced-during-download 0 / Failed 0.
- LICENCE TAGS: every entry now carries a `Licence tag:` line. Counts: Pexels 98, CC BY 2.0 18, CC BY-NC 2.0 5, CC BY-NC-ND 2.0 3, CC BY-NC-SA 2.0 3, CC BY-SA 2.0 5, CC BY-SA 3.0 1, CC BY-SA 4.0 4, CC0 1.0 3, CC0 1, Public Domain Mark 1.0 1. Non-commercial flags: CC BY-NC 2.0 (5), CC BY-NC-SA 2.0 (3), CC BY-NC-ND 2.0 (3) — 11 images, do not publish commercially; CC BY-ND 2.0 is now 0 (the one image was replaced). One entry (L-24 postmodern wall lamp) is tagged bare `CC0` because its source record states CC0 without a version number.
- UNSPLASH: 10 supplementary images verified via the Unsplash napi API (see `_FIX-Lighting-report.md`); 0 added to the sets.
- 3.8 circadian: NOT FOUND as a labelled category — see Gaps and the note under the 3.8 sets.

## Method

- Searched the Openverse API (https://api.openverse.org/v1/images/) with 30+ targeted queries (4 per subcategory, plus alternates for gaps). The API response for each image states title, licence, creator, source host, source page (`foreign_landing_url`) and direct file URL — that is the verification for Openverse images. A keyword filter removed off-topic hits (e.g. exteriors, people, artwork, diagrams); vague or unverifiable titles were not used.
- Searched Pexels via browser search and used only results whose Pexels photo page text states the photographer, 'License: Free' and a description. Licence is the Pexels Licence. Direct file URLs are now recorded for all Pexels images (FIX 2026-12-03): `images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg`, each HEAD-checked (200 + image/jpeg) — no direct URL was used without a 200 + image content-type HEAD.
- Searched Wikimedia Commons directly via its API (`imageinfo` + `extmetadata`: licence short name and artist) for a small number of clean files; only files with a readable author were used.
- Tried Unsplash: direct fetching of unsplash.com pages was blocked (401) and web search returned third-party mirrors rather than unsplash.com photo pages, so **0 Unsplash images are in the sets**. FIX 2026-12-03: the `unsplash.com/napi/search/photos` API endpoint did return 200 via curl, and 10 non-premium Lighting-relevant photos were verified there (HEAD 200 + image/jpeg) — listed only in `_FIX-Lighting-report.md` as supplementary candidates, not inserted into the sets. See Gaps.
- Image binaries ARE now downloaded (FIX pass 2026-12-03): `images/lighting/<SET-ID>/<SET-ID>-<n>.jpg`, 142 files, each verified as JPEG by `file`. The `Local file:` field on each entry gives its path.
- Contrast in each set is based on the source page title/description and the search query (e.g. 'bright sunlight' vs 'soft daylight'). Images were **not** visually inspected one by one in this pass — before use in a quiz, open each source page and check the picture really shows the labelled contrast. FIX 2026-12-03: the one flagged image (L-25, a wall lamp photographed in a jail-cell interior) was REPLACED with a domestic bedroom wall lamp — see FIX log below.
- Licence caution: several Openverse images carry CC BY-NC or CC BY-NC-ND licences (non-commercial / no-derivatives). They are fine to look at and compare in a private quiz, but **do not publish or adapt them commercially** without checking the licence. CC BY / CC BY-SA / CC0 / Pexels Licence images are the freest to reuse (attribution still required for CC BY / BY-SA).
- Prompt 3 rule: 50 sets is a POOL. Default quiz session is 10–15 sets, not 50 in one sitting.

## Gaps and honest limits

- **Unsplash: 0 images in the sets.** FIX 2026-12-03: one more attempt via curl — unsplash.com web search still 401/blocked, but the `unsplash.com/napi/search/photos` API endpoint returned 200 and 10 non-premium (non-Unsplash+) Lighting-relevant photos were verified (HEAD 200 + image/jpeg, photographer + page URL from the API record). They are listed ONLY in `_FIX-Lighting-report.md` as supplementary candidates, NOT inserted into the 50 sets, so the 142 count is unchanged. No Unsplash image was invented.
- **3.7 low ceiling is the thinnest subcategory.** Genuine low-ceiling photos are rare in free libraries. FIX 2026-12-03: two images that showed NO low ceiling were replaced with visually verified attic images — L-43 #2 is now a low-angle green attic with skylight windows (Pexels, Charl Durand) and L-44 #2 is now an attic bedroom with clearly sloping ceilings on both sides (Openverse/Flickr, felibrilu, CC BY-NC 2.0). The remaining proxies are kept and labelled honestly: L-39–L-42 are attic bedrooms/living rooms (sloping ceilings per source description), L-43 #1 and L-44 #1 are small bedrooms/rooms with no visible low ceiling. Ceiling height cannot be measured from a photo; label these as 'low / sloping ceiling (attic)' and check visually before use. Openverse query 'attic bedroom sloping ceiling' returned 0 results; 'attic bedroom' returned usable results.
- **3.2 cool-white side is thinner than the warm side.** 'Cool white' is rarely labelled as such in free photos; the cool side is represented by bright white kitchens, LED hallways and pale daylight interiors rather than labelled 2700K-vs-4000K comparisons. No Kelvin-labelled comparison image was found on an allowed source.
- **3.8 circadian: NOT FOUND as a labelled category (honest status, FIX 2026-12-03).** No image on an allowed source is explicitly labelled as a circadian-lighting example — Openverse 'circadian lighting' returns diagrams (biological-clock graphics), a lux meter and orange glasses, not interior lighting; 'warm evening light bedroom' returns mostly off-topic results. The best real evidence found is genuine morning/evening daylight in interiors: L-49 #2 is now 'Bedroom Window Sunrise' (verified morning sunlight through a bedroom window, visually checked) paired with L-49 #1 warm evening light, and L-50 is a morning-sunlight vs warm-evening-glow pair. The candle/LED images in L-45–L-48 are MOOD images only — do not present them as circadian evidence. See the note under the 3.8 sets.
- **2 Pexels photos were excluded** because the search snippet gave no photographer name ('Cozy Living Room with Beige Sofa and Floor Lamp'; 'White Chairs and Tables'). They are not counted.
- **1 Pexels photo excluded** for content/tags ('A Person Holding Lighted Candle in a Smokey Dark Room' — occult/witch tags). Not counted.
- Openverse results are CC-licensed images hosted mostly on Flickr/Wikimedia/Stocksnap/WordPress. The underlying host is named in each entry ('Openverse (via flickr)' etc.) so the provenance is transparent; the licence itself was verified via the Openverse API record.

## How to read each entry

Each image lists: title (as on the source page) · source page link · direct image URL (HEAD-verified for all 142) · local file (`images/lighting/<SET-ID>/`) · licence · licence tag (canonical) · photographer / author · why it fits (one line) · verified via.

### L-01 — Daylight: strong direct sun vs soft filtered daylight [3.1]

Contrast: strong direct sun vs soft filtered daylight [3.1]
- **A room with a window and chairs in front of it**
  - Source page: https://www.pexels.com/photo/a-room-with-a-window-and-chairs-in-front-of-it-20036257/
  - Direct image URL: https://images.pexels.com/photos/20036257/pexels-photo-20036257.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-01/L-01-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Ömer Gülen
  - Source: Pexels
  - Why it fits: Sunlight pouring through large windows onto chairs in a modern living room — strong direct daylight.
  - Verified via: Pexels photo page (via browser search)
- **Sunlit Room with Large Vintage Windows**
  - Source page: https://www.pexels.com/photo/sunlit-room-with-large-vintage-windows-34580507/
  - Direct image URL: https://images.pexels.com/photos/34580507/pexels-photo-34580507.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-01/L-01-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Жанна Алимкулова
  - Source: Pexels
  - Why it fits: Serene room with tall windows and curtains letting in natural sunlight — soft daylight.
  - Verified via: Pexels photo page (via browser search)
- **Window Interior**
  - Source page: https://stocksnap.io/photo/window-interior-NHSJ4SS96L
  - Direct image URL: https://cdn.stocksnap.io/img-thumbs/960w/NHSJ4SS96L.jpg
  - Local file: images/lighting/L-01/L-01-3.jpg
  - Licence: CC0 1.0
  - Licence tag: CC0 1.0
  - Photographer / author: Kelly Ishmael
  - Source: Openverse (via stocksnap)
  - Why it fits: Bright window interior — daylight through a window as the main light source.
  - Verified via: Openverse API

### L-02 — Daylight: bright even daylight vs curtained soft light [3.1]

Contrast: bright even daylight vs curtained soft light [3.1]
- **Modern Living Room**
  - Source page: https://www.pexels.com/photo/modern-living-room-10161225/
  - Direct image URL: https://images.pexels.com/photos/10161225/pexels-photo-10161225.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-02/L-02-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Yura Forrat
  - Source: Pexels
  - Why it fits: Spacious modern living room with large windows and natural sunlight — bright even daylight.
  - Verified via: Pexels photo page (via browser search)
- **Big Windows in a Living Room**
  - Source page: https://www.pexels.com/photo/big-windows-in-a-living-room-20360852/
  - Direct image URL: https://images.pexels.com/photos/20360852/pexels-photo-20360852.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-02/L-02-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Ánh Đặng
  - Source: Pexels
  - Why it fits: Large windows with natural light streaming through curtains — soft filtered daylight.
  - Verified via: Pexels photo page (via browser search)
- **Cozy living room with tropical patterned armchair and natural light from large windows**
  - Source page: https://commons.wikimedia.org/w/index.php?curid=196715603
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/6/6d/Cozy_living_room_with_tropical_patterned_armchair_and_natural_light_from_large_windows.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Local file: images/lighting/L-02/L-02-3.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: Shixart1985
  - Source: Openverse (via wikimedia)
  - Why it fits: Cosy living room, tropical-patterned armchair and natural light from large windows — soft daylight.
  - Verified via: Openverse API

### L-03 — Daylight: hard sunlight shafts vs bright empty room [3.1]

Contrast: hard sunlight shafts vs bright empty room [3.1]
- **Sun Shining though the Windows into a Room with a Carpet**
  - Source page: https://www.pexels.com/photo/windows-in-a-dark-room-with-sunlight-coming-through-27306334/
  - Direct image URL: https://images.pexels.com/photos/27306334/pexels-photo-27306334.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-03/L-03-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Sevgi LALE
  - Source: Pexels
  - Why it fits: Elegant room with large windows casting natural light onto patterned floor — strong sunlight shafts, darker room.
  - Verified via: Pexels photo page (via browser search)
- **Photo of an Empty House**
  - Source page: https://www.pexels.com/photo/photo-of-an-empty-house-5178095/
  - Direct image URL: https://images.pexels.com/photos/5178095/pexels-photo-5178095.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-03/L-03-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Curtis Adams
  - Source: Pexels
  - Why it fits: Bright living room with large window and hardwood floors — hard bright daylight in an empty room.
  - Verified via: Pexels photo page (via browser search)
- **Sunlight through Window**
  - Source page: https://www.flickr.com/photos/52477967@N00/365542069
  - Direct image URL: https://live.staticflickr.com/143/365542069_ce1f48eaa0_b.jpg
  - Local file: images/lighting/L-03/L-03-3.jpg
  - Licence: CC BY-SA 2.0
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: Michael S.
  - Source: Openverse (via flickr)
  - Why it fits: Sunlight through a window — direct sunbeam indoors.
  - Verified via: Openverse API

### L-04 — Daylight: gentle window light, plants vs bedroom [3.1]

Contrast: gentle window light, plants vs bedroom [3.1]
- **A room with a large window and plants**
  - Source page: https://www.pexels.com/photo/a-room-with-a-large-window-and-plants-27980887/
  - Direct image URL: https://images.pexels.com/photos/27980887/pexels-photo-27980887.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-04/L-04-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Magda Ehlers
  - Source: Pexels
  - Why it fits: Peaceful indoor space, sunlight streaming through a large window past plants — gentle daylight.
  - Verified via: Pexels photo page (via browser search)
- **Guest Bedroom**
  - Source page: https://www.flickr.com/photos/13067286@N06/2938224884
  - Direct image URL: https://live.staticflickr.com/3035/2938224884_056aae8434.jpg
  - Local file: images/lighting/L-04/L-04-2.jpg
  - Licence: CC BY-NC-ND 2.0
  - Licence tag: CC BY-NC-ND 2.0
  - Photographer / author: amburn.everett
  - Source: Openverse (via flickr)
  - Why it fits: Guest bedroom in sunlight — soft daylight in a bedroom.
  - Verified via: Openverse API

### L-05 — Daylight: sun on sofa vs dappled shadows vs big windows [3.1]

Contrast: sun on sofa vs dappled shadows vs big windows [3.1]
- **Cozy Living Room with Sunlit Sofa and Cushions**
  - Source page: https://www.pexels.com/photo/cozy-living-room-with-sunlit-sofa-and-cushions-33768105/
  - Direct image URL: https://images.pexels.com/photos/33768105/pexels-photo-33768105.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-05/L-05-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: By Esmirna
  - Source: Pexels
  - Why it fits: Sunlit modern living room with stylish sofa and cushions — warm direct sun on seating.
  - Verified via: Pexels photo page (via browser search)
- **Cozy Sunlit Living Room with Modern Decor**
  - Source page: https://www.pexels.com/photo/cozy-sunlit-living-room-with-modern-decor-31711073/
  - Direct image URL: https://images.pexels.com/photos/31711073/pexels-photo-31711073.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-05/L-05-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Heda Merve Korkmaz
  - Source: Pexels
  - Why it fits: Sunlight casts shadows in a colourful modern living-room corner — dappled daylight.
  - Verified via: Pexels photo page (via browser search)
- **File:Modern living room with large windows showing view of trees and lake in daylight.jpg**
  - Source page: https://commons.wikimedia.org/wiki/File%3AModern_living_room_with_large_windows_showing_view_of_trees_and_lake_in_daylight.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/7/7c/Modern_living_room_with_large_windows_showing_view_of_trees_and_lake_in_daylight.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Local file: images/lighting/L-05/L-05-3.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: Shixart1985
  - Source: Wikimedia Commons
  - Why it fits: Modern living room with large windows showing trees and lake in daylight — big-window daylight.
  - Verified via: Wikimedia Commons API (imageinfo extmetadata)

### L-06 — Daylight: bright empty room vs bright furnished room [3.1]

Contrast: bright empty room vs bright furnished room [3.1]
- **An Empty Living Room with Hardwood Flooring**
  - Source page: https://www.pexels.com/photo/an-empty-living-room-with-hardwood-flooring-7027844/
  - Direct image URL: https://images.pexels.com/photos/7027844/pexels-photo-7027844.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-06/L-06-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Curtis Adams
  - Source: Pexels
  - Why it fits: Bright empty living room with hardwood floor, ceiling fan and large windows — even bright daylight.
  - Verified via: Pexels photo page (via browser search)
- **Living Room with Natural Light from the Window**
  - Source page: https://www.pexels.com/photo/living-room-with-natural-light-from-the-window-7546721/
  - Direct image URL: https://images.pexels.com/photos/7546721/pexels-photo-7546721.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-06/L-06-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Bright modern living room with a sofa, coffee table and large window curtains — bright furnished room in natural daylight.
  - Verified via: Pexels photo page (via browser.open, 2026-12-03 FIX) + direct URL HEAD 200
- **modern dining room interior with sea / ocean view**
  - Source page: https://www.flickr.com/photos/96511847@N04/9199999759
  - Direct image URL: https://live.staticflickr.com/5322/9199999759_5977a397a4_b.jpg
  - Local file: images/lighting/L-06/L-06-3.jpg
  - Licence: Public Domain Mark 1.0
  - Licence tag: Public Domain Mark 1.0
  - Photographer / author: Foto Miki Digital
  - Source: Openverse (via flickr)
  - Why it fits: Modern dining room interior with a sea/ocean view — bright daylight, big view window.
  - Verified via: Openverse API

### L-07 — Daylight: pool of sun by a chair vs patterned sun vs skylight [3.1]

Contrast: pool of sun by a chair vs patterned sun vs skylight [3.1]
- **Contemporary Living Room With Armchair and Flower Vase**
  - Source page: https://www.pexels.com/photo/house-table-luxury-lamp-105004/
  - Direct image URL: https://images.pexels.com/photos/105004/pexels-photo-105004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-07/L-07-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Markus Spiske
  - Source: Pexels
  - Why it fits: Minimalist interior, armchair and vase by a sunlit window — focused pool of daylight.
  - Verified via: Pexels photo page (via browser search)
- **Light Shinning on the White Wall**
  - Source page: https://www.pexels.com/photo/light-shinning-on-the-white-wall-9026958/
  - Direct image URL: https://images.pexels.com/photos/9026958/pexels-photo-9026958.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-07/L-07-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Seferikalbiye
  - Source: Pexels
  - Why it fits: Elegant sunlit interior, intricate wall designs and warm light patterns on the tiled floor — strong sunlight patterns indoors.
  - Verified via: Pexels photo page (via browser search)
- **Cozy Bedroom**
  - Source page: https://www.pexels.com/photo/cozy-bedroom-7033676/
  - Direct image URL: https://images.pexels.com/photos/7033676/pexels-photo-7033676.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-07/L-07-3.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Ushindi Namegabe
  - Source: Pexels
  - Why it fits: Clean cosy bedroom with skylights, offering natural light and minimalist design — skylight daylight in a bedroom.
  - Verified via: Pexels photo page (via browser search)

### L-08 — Warm vs cool white: warm vintage lamp vs bright white kitchen [3.2]

Contrast: warm vintage lamp vs bright white kitchen [3.2]
- **Cozy Vintage Living Room with Warm Lamp Light**
  - Source page: https://www.pexels.com/photo/cozy-vintage-living-room-with-warm-lamp-light-30233118/
  - Direct image URL: https://images.pexels.com/photos/30233118/pexels-photo-30233118.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-08/L-08-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Esra Erdem
  - Source: Pexels
  - Why it fits: Ambient lighting in a vintage living room with a glowing table lamp — warm lamp glow.
  - Verified via: Pexels photo page (via browser search)
- **Contemporary light kitchen with stylish interior**
  - Source page: https://www.pexels.com/photo/contemporary-light-kitchen-with-stylish-interior-7214449/
  - Direct image URL: https://images.pexels.com/photos/7214449/pexels-photo-7214449.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-08/L-08-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Sleek white kitchen with contemporary design, modern island and stylish lighting — bright white kitchen light.
  - Verified via: Pexels photo page (via browser search)
- **Warm Living Area**
  - Source page: https://www.flickr.com/photos/109249103@N05/11065732584
  - Direct image URL: https://live.staticflickr.com/3720/11065732584_5940cc39c5_b.jpg
  - Local file: images/lighting/L-08/L-08-3.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: outreachr.com
  - Source: Openverse (via flickr)
  - Why it fits: Warm living area — warm lamp-lit living room.
  - Verified via: Openverse API

### L-09 — Warm vs cool white: warm floor lamp vs cool LED hall [3.2]

Contrast: warm floor lamp vs cool LED hall [3.2]
- **Black Floor Lamp Beside Gray Couch**
  - Source page: https://www.pexels.com/photo/black-floor-lamp-beside-gray-couch-3987481/
  - Direct image URL: https://images.pexels.com/photos/3987481/pexels-photo-3987481.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-09/L-09-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Lucian Petrean
  - Source: Pexels
  - Why it fits: Warm living room, soft couch and floor lamp casting shadows on the wall — warm floor-lamp light.
  - Verified via: Pexels photo page (via browser search)
- **Big hall in minimalistic style in modern apartment building**
  - Source page: https://www.pexels.com/photo/big-hall-in-minimalistic-style-in-modern-apartment-building-6238610/
  - Direct image URL: https://images.pexels.com/photos/6238610/pexels-photo-6238610.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-09/L-09-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Spacious contemporary hallway with glossy white cabinets, LED lighting — cool white LED hall light.
  - Verified via: Pexels photo page (via browser search)
- **Plywood Floors, Plywood Ceiling, Plywood Built-In Furniture**
  - Source page: https://www.flickr.com/photos/25186605@N04/17149366000
  - Direct image URL: https://live.staticflickr.com/7688/17149366000_0977ca77de_b.jpg
  - Local file: images/lighting/L-09/L-09-3.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: Jeremy Levine Design
  - Source: Openverse (via flickr)
  - Why it fits: Plywood floors, ceiling and built-in furniture — pale wood interior in cool bright daylight.
  - Verified via: Openverse API

### L-10 — Warm vs cool white: warm bedside lamp vs white kitchen [3.2]

Contrast: warm bedside lamp vs white kitchen [3.2]
- **Warm Interior Lamp on Wooden Nightstand**
  - Source page: https://www.pexels.com/photo/warm-interior-lamp-on-wooden-nightstand-29100031/
  - Direct image URL: https://images.pexels.com/photos/29100031/pexels-photo-29100031.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-10/L-10-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Bruna Corrêa
  - Source: Pexels
  - Why it fits: Cosy room with warm lamp glow on a wooden nightstand — warm bedside light.
  - Verified via: Pexels photo page (via browser search)
- **Contemporary White Kitchen Design**
  - Source page: https://www.pexels.com/photo/contemporary-white-kitchen-design-6920453/
  - Direct image URL: https://images.pexels.com/photos/6920453/pexels-photo-6920453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-10/L-10-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Elegant minimalist kitchen interior with white cabinets and modern lighting — clean white light.
  - Verified via: Pexels photo page (via browser search)
- **Cozy bedroom setting with warm lighting and simple furniture in a private space**
  - Source page: https://commons.wikimedia.org/w/index.php?curid=198764633
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/8/86/Cozy_bedroom_setting_with_warm_lighting_and_simple_furniture_in_a_private_space.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Local file: images/lighting/L-10/L-10-3.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: Shixart1985
  - Source: Openverse (via wikimedia)
  - Why it fits: Cosy bedroom setting with warm lighting and simple furniture — warm bedroom glow.
  - Verified via: Openverse API

### L-11 — Warm vs cool white: warm lamp in a dark room vs bright white kitchen [3.2]

Contrast: warm lamp in a dark room vs bright white kitchen [3.2]
- **Lamp with Yellow Light in Dark Room**
  - Source page: https://www.pexels.com/photo/lamp-with-yellow-light-in-dark-room-17027430/
  - Direct image URL: https://images.pexels.com/photos/17027430/pexels-photo-17027430.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-11/L-11-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Kyle Miller
  - Source: Pexels
  - Why it fits: Cosy room with a warm lamp light seen through an open door — warm yellow lamp in a dark room.
  - Verified via: Pexels photo page (via browser search)
- **Minimalistic interior of contemporary kitchen**
  - Source page: https://www.pexels.com/photo/minimalistic-interior-of-contemporary-kitchen-7214463/
  - Direct image URL: https://images.pexels.com/photos/7214463/pexels-photo-7214463.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-11/L-11-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Elegant modern kitchen with white and wood elements, clean design and contemporary lighting — bright white kitchen.
  - Verified via: Pexels photo page (via browser search)
- **lamp in the living room**
  - Source page: https://www.flickr.com/photos/39534066@N00/6373222027
  - Direct image URL: https://live.staticflickr.com/6019/6373222027_cd89077a94_b.jpg
  - Local file: images/lighting/L-11/L-11-3.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: l . e . o
  - Source: Openverse (via flickr)
  - Why it fits: Lamp in the living room — a lit lamp as a warm focal point.
  - Verified via: Openverse API

### L-12 — Warm vs cool white: warm evening lamp vs LED corridor vs pale daylight kitchen [3.2]

Contrast: warm evening lamp vs LED corridor vs pale daylight kitchen [3.2]
- **Cozy Interior with Shadows and Lamp Light**
  - Source page: https://www.pexels.com/photo/cozy-interior-with-shadows-and-lamp-light-34662921/
  - Direct image URL: https://images.pexels.com/photos/34662921/pexels-photo-34662921.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-12/L-12-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Alina Zerkalii
  - Source: Pexels
  - Why it fits: Warm evening light casting shadows in a cosy living room with a modern lamp — warm evening glow.
  - Verified via: Pexels photo page (via browser search)
- **Corridor of apartment with modern living room**
  - Source page: https://www.pexels.com/photo/corridor-of-apartment-with-modern-living-room-7214741/
  - Direct image URL: https://images.pexels.com/photos/7214741/pexels-photo-7214741.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-12/L-12-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Contemporary living room, stylish sofa, brick walls and ambient LED lighting — LED ambient strip light.
  - Verified via: Pexels photo page (via browser search)
- **Sustainable Kitchen - Recycled Wood Flooring and Ceiling**
  - Source page: https://www.flickr.com/photos/25186605@N04/17336540631
  - Direct image URL: https://live.staticflickr.com/7792/17336540631_8c9da2486c_b.jpg
  - Local file: images/lighting/L-12/L-12-3.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: Jeremy Levine Design
  - Source: Openverse (via flickr)
  - Why it fits: Sustainable kitchen, recycled wood floor and ceiling — bright pale kitchen in daylight (cool side).
  - Verified via: Openverse API

### L-13 — Warm vs cool white: warm lamp glow vs cool white globe [3.2]

Contrast: warm lamp glow vs cool white globe [3.2]
- **Photograph of a Lamp**
  - Source page: https://www.pexels.com/photo/photograph-of-a-lamp-12261489/
  - Direct image URL: https://images.pexels.com/photos/12261489/pexels-photo-12261489.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-13/L-13-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Berkant .
  - Source: Pexels
  - Why it fits: Warm cosy lamp illuminating a room, vintage ambience — close warm lamp glow.
  - Verified via: Pexels photo page (via browser search)
- **White Light Ball over a Marble Top Table**
  - Source page: https://www.pexels.com/photo/white-light-ball-over-a-marble-top-table-6825308/
  - Direct image URL: https://images.pexels.com/photos/6825308/pexels-photo-6825308.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-13/L-13-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: kaboompics
  - Source: Pexels
  - Why it fits: Minimalist scene, round spherical lamp on a marble-top table — cool white globe lamp.
  - Verified via: Pexels photo page (via browser search)
- **Cozy bedroom with a vintage nightstand featuring a wifi sign and decorative lamp**
  - Source page: https://www.flickr.com/photos/202846129@N03/54584348853
  - Direct image URL: https://live.staticflickr.com/65535/54584348853_d505582501_b.jpg
  - Local file: images/lighting/L-13/L-13-3.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: nenadstojkovicart
  - Source: Openverse (via flickr)
  - Why it fits: Cosy bedroom with a vintage nightstand — warm bedside lamp light.
  - Verified via: Openverse API

### L-14 — Ambient: bright sunlit ambient vs dim warm floor-lamp ambient [3.3]

Contrast: bright sunlit ambient vs dim warm floor-lamp ambient [3.3]
- **Photo of Lamp Near a Sofa**
  - Source page: https://www.pexels.com/photo/8680790/
  - Direct image URL: https://images.pexels.com/photos/8680790/pexels-photo-8680790.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-14/L-14-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Ksu&Eli Studio
  - Source: Pexels
  - Why it fits: Warm inviting living room, sunlit sofa and floor lamp — warm lamp light in daylight.
  - Verified via: Pexels photo page (via browser search)
- **Cozy Minimalist Room with Floor Lamp Lighting**
  - Source page: https://www.pexels.com/photo/cozy-minimalist-room-with-floor-lamp-lighting-32684360/
  - Direct image URL: https://images.pexels.com/photos/32684360/pexels-photo-32684360.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-14/L-14-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Zafer Erdoğan
  - Source: Pexels
  - Why it fits: Warm moody minimalist room, glowing floor lamp beside a wooden table — dim warm ambient.
  - Verified via: Pexels photo page (via browser search)
- **Peggy's Zen living room makeover, white sofa, pink tulips, bright pillows, maroon throw, natural woven drum shaped tables, jute rug, refinished floor, old brass floor lamp, Seattle, Washington, USA**
  - Source page: https://www.flickr.com/photos/71401718@N00/465852851
  - Direct image URL: https://live.staticflickr.com/171/465852851_a341bac227_b.jpg
  - Local file: images/lighting/L-14/L-14-3.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: Wonderlane
  - Source: Openverse (via flickr)
  - Why it fits: Bright living-room makeover, white sofa, pink tulips, bright pillows — bright ambient living room.
  - Verified via: Openverse API

### L-15 — Ambient: soft living-room ceiling light vs bright ceiling vs geometric bedroom lamps [3.3]

Contrast: soft living-room ceiling light vs bright ceiling vs geometric bedroom lamps [3.3]
- **Timber Creek Retreat - living-room**
  - Source page: https://www.flickr.com/photos/43814362@N02/4033228643
  - Direct image URL: https://live.staticflickr.com/2615/4033228643_c3b0d9b890.jpg
  - Local file: images/lighting/L-15/L-15-1.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: Our Home At
  - Source: Openverse (via flickr)
  - Why it fits: Timber Creek Retreat living room — soft ambient ceiling light in a living room.
  - Verified via: Openverse API
- **Heavenly ceiling**
  - Source page: https://www.flickr.com/photos/98786299@N00/32527087074
  - Direct image URL: https://live.staticflickr.com/752/32527087074_0d7bf9325f_b.jpg
  - Local file: images/lighting/L-15/L-15-2.jpg
  - Licence: CC BY-NC-SA 2.0
  - Licence tag: CC BY-NC-SA 2.0
  - Photographer / author: PeterThoeny
  - Source: Openverse (via flickr)
  - Why it fits: Heavenly ceiling — decorative ceiling with light; bright ambient ceiling feature.
  - Verified via: Openverse API
- **Bedroom interior with geometric lamps and ceiling**
  - Source page: https://www.pexels.com/photo/bedroom-interior-with-geometric-lamps-and-ceiling-7061665/
  - Direct image URL: https://images.pexels.com/photos/7061665/pexels-photo-7061665.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-15/L-15-3.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Minimalist bedroom, grey tones, modern furniture and ambient lighting — geometric ambient lamps.
  - Verified via: Pexels photo page (via browser search)

### L-16 — Ambient: floor-lamp shadows vs soft bedroom light vs everyday room light [3.3]

Contrast: floor-lamp shadows vs soft bedroom light vs everyday room light [3.3]
- **Cozy Interior with Elegant Floor Lamp and Shadows**
  - Source page: https://www.pexels.com/photo/cozy-interior-with-elegant-floor-lamp-and-shadows-35266449/
  - Direct image URL: https://images.pexels.com/photos/35266449/pexels-photo-35266449.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-16/L-16-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Vural Yavas
  - Source: Pexels
  - Why it fits: Warm inviting living room, stylish floor lamp casting soft shadows — warm ambient lamp light.
  - Verified via: Pexels photo page (via browser search)
- **Cozy Bedroom Interior with Warm Lighting**
  - Source page: https://www.pexels.com/photo/cozy-bedroom-interior-with-warm-lighting-36639777/
  - Direct image URL: https://images.pexels.com/photos/36639777/pexels-photo-36639777/free-photo-of-cozy-bedroom-interior-with-warm-lighting.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-16/L-16-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Novirina
  - Source: Pexels
  - Why it fits: Elegant bedroom with a soft cosy bed and a lit bedside lamp creating a warm ambience — soft warm bedroom light.
  - Verified via: Pexels photo page (via browser.open, 2026-12-03 FIX) + direct URL HEAD 200
- **College Apartment - Living Room**
  - Source page: https://www.flickr.com/photos/36275986@N00/2679130228
  - Direct image URL: https://live.staticflickr.com/3219/2679130228_e4f65354ba_b.jpg
  - Local file: images/lighting/L-16/L-16-3.jpg
  - Licence: CC BY-NC-ND 2.0
  - Licence tag: CC BY-NC-ND 2.0
  - Photographer / author: Viet Hoang
  - Source: Openverse (via flickr)
  - Why it fits: College apartment living room — everyday ambient room light.
  - Verified via: Openverse API

### L-17 — Ambient: warm lamp by window vs white industrial light vs soft bedside lamp [3.3]

Contrast: warm lamp by window vs white industrial light vs soft bedside lamp [3.3]
- **Floor Lamp beside Window**
  - Source page: https://www.pexels.com/photo/floor-lamp-beside-window-14367647/
  - Direct image URL: https://images.pexels.com/photos/14367647/pexels-photo-14367647.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-17/L-17-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Denis Gvozdov
  - Source: Pexels
  - Why it fits: Warm inviting living room with soft lighting, comfy sofa — warm floor lamp by window.
  - Verified via: Pexels photo page (via browser search)
- **Black Metal Frame White Light**
  - Source page: https://www.pexels.com/photo/black-metal-frame-white-light-5644304/
  - Direct image URL: https://images.pexels.com/photos/5644304/pexels-photo-5644304.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-17/L-17-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Polina
  - Source: Pexels
  - Why it fits: Minimalist interior, industrial-style pipe light fixture hanging from a vaulted ceiling — white industrial light, high ceiling.
  - Verified via: Pexels photo page (via browser search)
- **Minimal interior design of light cozy bedroom**
  - Source page: https://www.pexels.com/photo/minimal-interior-design-of-light-cozy-bedroom-5490384/
  - Direct image URL: https://images.pexels.com/photos/5490384/pexels-photo-5490384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-17/L-17-3.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Rachel Claire
  - Source: Pexels
  - Why it fits: Serene bedroom with cosy bedding, an inviting lamp and soft slippers — soft bedside lamp light.
  - Verified via: Pexels photo page (via browser search)

### L-18 — Ambient: warm table lamps vs chandelier bedroom vs bamboo pendant [3.3]

Contrast: warm table lamps vs chandelier bedroom vs bamboo pendant [3.3]
- **Elegant Modern Living Room Interior with Lighting**
  - Source page: https://www.pexels.com/photo/elegant-modern-living-room-interior-with-lighting-36864626/
  - Direct image URL: https://images.pexels.com/photos/36864626/pexels-photo-36864626.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-18/L-18-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Grbr Snts
  - Source: Pexels
  - Why it fits: Stylish modern interior, warm lighting from table lamps on a white cabinet — warm table-lamp ambient.
  - Verified via: Pexels photo page (via browser search)
- **A White Bed Linen on the Bed with Chandelier Hanging on the Ceiling**
  - Source page: https://www.pexels.com/photo/a-white-bed-linen-on-the-bed-with-chandelier-hanging-on-the-ceiling-8135105/
  - Direct image URL: https://images.pexels.com/photos/8135105/pexels-photo-8135105.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-18/L-18-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Contemporary bedroom featuring a luxury chandelier, brown accents and a plush bed — modern chandelier bedroom.
  - Verified via: Pexels photo page (via browser search)
- **Bed Near Hanging bamboo Light**
  - Source page: https://www.pexels.com/photo/bed-near-hanging-bamboo-light-6580407/
  - Direct image URL: https://images.pexels.com/photos/6580407/pexels-photo-6580407.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-18/L-18-3.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Stylish modern bedroom featuring bamboo decor and cosy lighting — bamboo pendant over a bed.
  - Verified via: Pexels photo page (via browser search)

### L-19 — Ambient: cabin glow vs warm bedroom tea service vs hallway wall wash [3.3]

Contrast: cabin glow vs warm bedroom tea service vs hallway wall wash [3.3]
- **File:Cozy wooden cabin interior with a bed.jpg**
  - Source page: https://commons.wikimedia.org/wiki/File%3ACozy_wooden_cabin_interior_with_a_bed.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/0/0e/Cozy_wooden_cabin_interior_with_a_bed.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Local file: images/lighting/L-19/L-19-1.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: Shixart1985
  - Source: Wikimedia Commons
  - Why it fits: Cosy wooden cabin interior with a bed — warm rustic cabin glow, ambient.
  - Verified via: Wikimedia Commons API (imageinfo extmetadata)
- **Cozy bedroom setup with tea service in a warm and inviting space during the daylight hours**
  - Source page: https://www.flickr.com/photos/202846129@N03/54584123451
  - Direct image URL: https://live.staticflickr.com/65535/54584123451_36fd26e9bf_b.jpg
  - Local file: images/lighting/L-19/L-19-2.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: nenadstojkovicart
  - Source: Openverse (via flickr)
  - Why it fits: Cosy bedroom setup with tea service in a warm inviting space — warm ambient bedroom light.
  - Verified via: Openverse API
- **Blue room**
  - Source page: https://www.flickr.com/photos/62068535@N08/52613273514
  - Direct image URL: https://live.staticflickr.com/65535/52613273514_1540bfd18c_b.jpg
  - Local file: images/lighting/L-19/L-19-3.jpg
  - Licence: CC BY-NC 2.0
  - Licence tag: CC BY-NC 2.0
  - Photographer / author: Stefan Wittebol Photography
  - Source: Openverse (via flickr)
  - Why it fits: Blue room — hallway/room with wall-mounted light, cool blue walls.
  - Verified via: Openverse API

### L-20 — Wall: warm glowing sconce vs subtle single sconce [3.4]

Contrast: warm glowing sconce vs subtle single sconce [3.4]
- **Glowing lamps on wall at low light**
  - Source page: https://www.pexels.com/photo/glowing-lamps-on-wall-at-low-light-6045168/
  - Direct image URL: https://images.pexels.com/photos/6045168/pexels-photo-6045168.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-20/L-20-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Skylar Kang
  - Source: Pexels
  - Why it fits: Vintage wall sconce lamp casting a warm glow inside a room — wall light as the main glow.
  - Verified via: Pexels photo page (via browser search)
- **Sconce Illuminating the Wall**
  - Source page: https://www.pexels.com/photo/sconce-illuminating-the-wall-17246945/
  - Direct image URL: https://images.pexels.com/photos/17246945/pexels-photo-17246945.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-20/L-20-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Random Clicks.. ..
  - Source: Pexels
  - Why it fits: Subtle illumination from a single wall sconce against a stylish interior wall — quiet wall light.
  - Verified via: Pexels photo page (via browser search)
- **File:Brass wall lamp with tulip-shaped glass.jpg**
  - Source page: https://commons.wikimedia.org/wiki/File%3ABrass_wall_lamp_with_tulip-shaped_glass.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/f/f1/Brass_wall_lamp_with_tulip-shaped_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Local file: images/lighting/L-20/L-20-3.jpg
  - Licence: CC BY-SA 4.0
  - Licence tag: CC BY-SA 4.0
  - Photographer / author: Wilrooij
  - Source: Wikimedia Commons
  - Why it fits: Brass wall lamp with tulip-shaped glass — wall lamp as a crafted object.
  - Verified via: Wikimedia Commons API (imageinfo extmetadata)

### L-21 — Wall: vintage warm sconce vs minimalist sconce vs designer lamp [3.4]

Contrast: vintage warm sconce vs minimalist sconce vs designer lamp [3.4]
- **Elegant Wall Sconce with Warm Light Atmosphere**
  - Source page: https://www.pexels.com/photo/elegant-wall-sconce-with-warm-light-atmosphere-30120703/
  - Direct image URL: https://images.pexels.com/photos/30120703/pexels-photo-30120703.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-21/L-21-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Александр
  - Source: Pexels
  - Why it fits: Vintage wall sconce casting a warm cosy glow indoors — warm sconce ambience.
  - Verified via: Pexels photo page (via browser search)
- **Minimalist Wall Lamp with Soft Lighting in Modern Interior**
  - Source page: https://www.pexels.com/photo/minimalist-wall-lamp-with-soft-lighting-in-modern-interior-32270879/
  - Direct image URL: https://images.pexels.com/photos/32270879/pexels-photo-32270879.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-21/L-21-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Shashank Barua
  - Source: Pexels
  - Why it fits: Elegant wall lamp casting warm light against a two-tone wall — soft modern wall light.
  - Verified via: Pexels photo page (via browser search)
- **File:Ingo Maurer Pollux wall table lamp.jpg**
  - Source page: https://commons.wikimedia.org/wiki/File%3AIngo_Maurer_Pollux_wall_table_lamp.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/5/55/Ingo_Maurer_Pollux_wall_table_lamp.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Local file: images/lighting/L-21/L-21-3.jpg
  - Licence: CC BY-SA 4.0
  - Licence tag: CC BY-SA 4.0
  - Photographer / author: Jula2812
  - Source: Wikimedia Commons
  - Why it fits: Ingo Maurer Pollux wall/table lamp — designer wall lamp.
  - Verified via: Wikimedia Commons API (imageinfo extmetadata)

### L-22 — Wall: rustic wall lamp in a room vs lantern sconce vs sconces being fitted [3.4]

Contrast: rustic wall lamp in a room vs lantern sconce vs sconces being fitted [3.4]
- **Cozy Rustic Interior with Warm Lighting**
  - Source page: https://www.pexels.com/photo/cozy-rustic-interior-with-warm-lighting-31579984/
  - Direct image URL: https://images.pexels.com/photos/31579984/pexels-photo-31579984.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-22/L-22-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Pew Nguyen
  - Source: Pexels
  - Why it fits: Serene rustic interior with a vintage wall lamp casting warm light — wall lamp in a room setting.
  - Verified via: Pexels photo page (via browser search)
- **Photo of a Lighted Sconce Mounted on a Brown Wall**
  - Source page: https://www.pexels.com/photo/photo-of-a-lighted-sconce-mounted-on-a-brown-wall-2637757/
  - Direct image URL: https://images.pexels.com/photos/2637757/pexels-photo-2637757.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-22/L-22-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Tassana Thaveeteeratham
  - Source: Pexels
  - Why it fits: Vintage lantern sconce illuminates a wall with a warm inviting glow — close wall sconce.
  - Verified via: Pexels photo page (via browser search)
- **Installing new sconce lighting in the buffet 2/2**
  - Source page: https://www.flickr.com/photos/27777613@N00/85841865
  - Direct image URL: https://live.staticflickr.com/6/85841865_d16ce5bfb9_b.jpg
  - Local file: images/lighting/L-22/L-22-3.jpg
  - Licence: CC BY-NC-ND 2.0
  - Licence tag: CC BY-NC-ND 2.0
  - Photographer / author: mr.enigma
  - Source: Openverse (via flickr)
  - Why it fits: Installing new sconce lighting — wall sconces being fitted, lit.
  - Verified via: Openverse API

### L-23 — Wall: sconce at night vs wall lamp in a bright room vs finished interior [3.4]

Contrast: sconce at night vs wall lamp in a bright room vs finished interior [3.4]
- **Metal Sconce Light Switched on during Night Time**
  - Source page: https://www.pexels.com/photo/metal-sconce-light-switched-on-during-night-time-764698/
  - Direct image URL: https://images.pexels.com/photos/764698/pexels-photo-764698.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-23/L-23-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: takenbytablo
  - Source: Pexels
  - Why it fits: Close-up of a vintage wall lamp casting soft light in the dark — sconce at night.
  - Verified via: Pexels photo page (via browser search)
- **Minimalist interior style with wooden table and chairs at home**
  - Source page: https://www.pexels.com/photo/minimalist-interior-style-with-wooden-table-and-chairs-at-home-3952048/
  - Direct image URL: https://images.pexels.com/photos/3952048/pexels-photo-3952048.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-23/L-23-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Ksenia Chernaya
  - Source: Pexels
  - Why it fits: Minimalist interior, wooden table and chairs and a modern wall lamp — wall lamp in a bright room.
  - Verified via: Pexels photo page (via browser search)
- **Complete Makeover - painted fireplace, refinished floor, Zen slate hearth, interior design, with Buddha statue, original art, simple lamp, rocking chair, ficus plant, green pillow, Seattle, Washington, USA**
  - Source page: https://www.flickr.com/photos/71401718@N00/2089462975
  - Direct image URL: https://live.staticflickr.com/2242/2089462975_aca46c97c7_b.jpg
  - Local file: images/lighting/L-23/L-23-3.jpg
  - Licence: CC0 1.0
  - Licence tag: CC0 1.0
  - Photographer / author: Wonderlane
  - Source: Openverse (via flickr)
  - Why it fits: Complete makeover, painted fireplace, refinished floor — room with wall lighting in a finished interior.
  - Verified via: Openverse API

### L-24 — Wall: Art Deco sconce in black-and-white vs warm wall lamp vs postmodern lamp [3.4]

Contrast: Art Deco sconce in black-and-white vs warm wall lamp vs postmodern lamp [3.4]
- **Elegant Design Lamp in Black and White**
  - Source page: https://www.pexels.com/photo/elegant-design-lamp-in-black-and-white-18396171/
  - Direct image URL: https://images.pexels.com/photos/18396171/pexels-photo-18396171.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-24/L-24-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Eliel Souza
  - Source: Pexels
  - Why it fits: Black-and-white photo of an elegant Art Deco metallic wall sconce — wall light as design object.
  - Verified via: Pexels photo page (via browser search)
- **Cozy Wall-Mounted Lamp with Warm Lighting**
  - Source page: https://www.pexels.com/photo/cozy-wall-mounted-lamp-with-warm-lighting-35138368/
  - Direct image URL: https://images.pexels.com/photos/35138368/pexels-photo-35138368.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-24/L-24-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Rashed Hossain
  - Source: Pexels
  - Why it fits: Elegant wall-mounted lamp casting warm light in a cosy room — warm wall light.
  - Verified via: Pexels photo page (via browser search)
- **File:Postmodern wall lamp in the Mița the Cyclist House, Bucharest.jpg**
  - Source page: https://commons.wikimedia.org/wiki/File%3APostmodern_wall_lamp_in_the_Mi%C8%9Ba_the_Cyclist_House%2C_Bucharest.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/f/f8/Postmodern_wall_lamp_in_the_Mi%C8%9Ba_the_Cyclist_House%2C_Bucharest.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Local file: images/lighting/L-24/L-24-3.jpg
  - Licence: CC0
  - Licence tag: CC0
  - Photographer / author: Neoclassicism Enthusiast
  - Source: Wikimedia Commons
  - Why it fits: Postmodern wall lamp in the Mița the Cyclist House, Bucharest — sculptural wall lamp.
  - Verified via: Wikimedia Commons API (imageinfo extmetadata)

### L-25 — Wall: domestic wall lamp in a bedroom vs rustic sconces vs red hallway wash [3.4]

Contrast: domestic wall lamp in a bedroom vs rustic sconces vs red hallway wash [3.4]
- **Minimalist Bedroom with Dark Wooden Chair and Wall Lamp**
  - Source page: https://www.pexels.com/photo/bedroom-plant-pot-morning-4045547/
  - Direct image URL: https://images.pexels.com/photos/4045547/pexels-photo-4045547.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-25/L-25-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: cottonbro studio
  - Source: Pexels
  - Why it fits: Bright and cosy bedroom corner with a dark wooden chair, potted plant and wall-mounted lamp — a proper domestic wall lamp in a lived-in bedroom.
  - Verified via: Pexels photo page (via browser.open, 2026-12-03 FIX) + direct URL HEAD 200
- **Can on Table Near Turned-on Lamp Sconces**
  - Source page: https://www.pexels.com/photo/can-on-table-near-turned-on-lamp-sconces-631411/
  - Direct image URL: https://images.pexels.com/photos/631411/pexels-photo-631411.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-25/L-25-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Ingo Joseph
  - Source: Pexels
  - Why it fits: Cosy rustic interior, geometric pendant lamps and a large wooden table against a patterned wall — sconces lit in a room.
  - Verified via: Pexels photo page (via browser search)
- **Red hallway**
  - Source page: https://www.flickr.com/photos/62068535@N08/52607097091
  - Direct image URL: https://live.staticflickr.com/65535/52607097091_8aa162a20e_b.jpg
  - Local file: images/lighting/L-25/L-25-3.jpg
  - Licence: CC BY-NC 2.0
  - Licence tag: CC BY-NC 2.0
  - Photographer / author: Stefan Wittebol Photography
  - Source: Openverse (via flickr)
  - Why it fits: Red hallway — hallway with wall light, strong red walls; contrast with the blue room.
  - Verified via: Openverse API

### L-26 — Task: close desk-lamp glow vs minimal desk lamp vs white desk light [3.5]

Contrast: close desk-lamp glow vs minimal desk lamp vs white desk light [3.5]
- **Close-up of an Electric Lamp on a Desk**
  - Source page: https://www.pexels.com/photo/close-up-of-an-electric-lamp-on-a-desk-12259607
  - Direct image URL: https://images.pexels.com/photos/12259607/pexels-photo-12259607.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-26/L-26-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Luke M
  - Source: Pexels
  - Why it fits: Close-up of a desk lamp casting a warm glow over books in a dimly lit library — focused task light.
  - Verified via: Pexels photo page (via browser search)
- **Black Metal Desk Lamp**
  - Source page: https://www.pexels.com/photo/black-metal-desk-lamp-1112598/
  - Direct image URL: https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-26/L-26-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Eneida Nieves
  - Source: Pexels
  - Why it fits: Minimalistic desk lamp illuminating a succulent on a wooden table — minimal task lamp.
  - Verified via: Pexels photo page (via browser search)
- **File:White desk light.jpg**
  - Source page: https://commons.wikimedia.org/wiki/File%3AWhite_desk_light.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/0/09/White_desk_light.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Local file: images/lighting/L-26/L-26-3.jpg
  - Licence: CC BY-SA 4.0
  - Licence tag: CC BY-SA 4.0
  - Photographer / author: Thidapa
  - Source: Wikimedia Commons
  - Why it fits: White desk light — plain modern desk lamp, product-style shot.
  - Verified via: Wikimedia Commons API (imageinfo extmetadata)

### L-27 — Task: reading at a desk at night vs desk work vs reading corner [3.5]

Contrast: reading at a desk at night vs desk work vs reading corner [3.5]
- **Thoughtful man with books at desk in night**
  - Source page: https://www.pexels.com/photo/thoughtful-man-with-books-at-desk-in-night-7063777/
  - Direct image URL: https://images.pexels.com/photos/7063777/pexels-photo-7063777.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-27/L-27-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Dziana Hasanbekava
  - Source: Pexels
  - Why it fits: Black-and-white image of a man reading at a desk, illuminated by a lamp at night — desk lamp as reading light (person in shot).
  - Verified via: Pexels photo page (via browser search)
- **Lamp, Mouse and Keyboard on Desk**
  - Source page: https://www.pexels.com/photo/lamp-mouse-and-keyboard-on-desk-16788743/
  - Direct image URL: https://images.pexels.com/photos/16788743/pexels-photo-16788743.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-27/L-27-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Shaira Osmani
  - Source: Pexels
  - Why it fits: Cosy workspace with a glowing lamp, keyboard and mug — desk lamp lighting a work surface.
  - Verified via: Pexels photo page (via browser search)
- **Reading corner with armchair and lamp**
  - Source page: https://commons.wikimedia.org/w/index.php?curid=20690570
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/7/7f/Reading_corner_with_armchair_and_lamp.jpg
  - Local file: images/lighting/L-27/L-27-3.jpg
  - Licence: CC BY-SA 3.0
  - Licence tag: CC BY-SA 3.0
  - Photographer / author: Kotivalo
  - Source: Openverse (via wikimedia)
  - Why it fits: Reading corner with armchair and lamp — classic task/reading light set-up.
  - Verified via: Openverse API

### L-28 — Task: retro desk lamp vs modern yellow lamp vs sunlit reading corner [3.5]

Contrast: retro desk lamp vs modern yellow lamp vs sunlit reading corner [3.5]
- **Desk with Retro Lamp**
  - Source page: https://www.pexels.com/photo/desk-with-retro-lamp-20398191/
  - Direct image URL: https://images.pexels.com/photos/20398191/pexels-photo-20398191.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-28/L-28-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Orhan Pergel
  - Source: Pexels
  - Why it fits: Classic desk lamp casting soft light on a wooden desk, in black and white — retro task lamp.
  - Verified via: Pexels photo page (via browser search)
- **Modern Yellow Lamp on Minimalist Desk**
  - Source page: https://www.pexels.com/photo/modern-yellow-lamp-on-minimalist-desk-28461150/
  - Direct image URL: https://images.pexels.com/photos/28461150/pexels-photo-28461150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-28/L-28-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Alpha En
  - Source: Pexels
  - Why it fits: Chic yellow lamp illuminating a modern desk setup — bright modern task lamp, colour accent.
  - Verified via: Pexels photo page (via browser search)
- **Cozy reading corner with vintage decor and modern lighting in a sunlit living space**
  - Source page: https://commons.wikimedia.org/w/index.php?curid=196089322
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/1/1d/Cozy_reading_corner_with_vintage_decor_and_modern_lighting_in_a_sunlit_living_space.jpg
  - Local file: images/lighting/L-28/L-28-3.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: Shixart1985
  - Source: Openverse (via wikimedia)
  - Why it fits: Cosy reading corner with vintage decor and modern lighting in a sunlit living room — reading light in daylight.
  - Verified via: Openverse API

### L-29 — Task: warm desk lamp in a dark room vs lamp silhouette vs bedside lamp [3.5]

Contrast: warm desk lamp in a dark room vs lamp silhouette vs bedside lamp [3.5]
- **Lamp on a Desk**
  - Source page: https://www.pexels.com/photo/lamp-on-a-desk-15664927/
  - Direct image URL: https://images.pexels.com/photos/15664927/pexels-photo-15664927.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-29/L-29-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Amine İspir
  - Source: Pexels
  - Why it fits: Warm desk lamp casting soft light on a cluttered workspace, dark cosy ambience — warm task light.
  - Verified via: Pexels photo page (via browser search)
- **Selective Focus Photography of Task Lamp**
  - Source page: https://www.pexels.com/photo/selective-focus-photography-of-task-lamp-915969/
  - Direct image URL: https://images.pexels.com/photos/915969/pexels-photo-915969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-29/L-29-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Steve A Johnson
  - Source: Pexels
  - Why it fits: Artistic silhouette of a desk lamp framed against a vibrant sunset through a window — task lamp as silhouette.
  - Verified via: Pexels photo page (via browser search)
- **The #liwest14 dorm rooms are so cute - bedside reading lamp!**
  - Source page: https://www.flickr.com/photos/93307622@N00/14541404709
  - Direct image URL: https://live.staticflickr.com/5576/14541404709_b90120e0f0_b.jpg
  - Local file: images/lighting/L-29/L-29-3.jpg
  - Licence: CC BY-SA 2.0
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: esquetee
  - Source: Openverse (via flickr)
  - Why it fits: Dorm room bedside reading lamp — small bedside task lamp.
  - Verified via: Openverse API

### L-30 — Task: kitchen under-cabinet lighting, three kitchens [3.5]

Contrast: kitchen under-cabinet lighting, three kitchens [3.5]
- **Kitchen - under cabinet lighting upgrade**
  - Source page: https://www.flickr.com/photos/23243094@N00/4478543129
  - Direct image URL: https://live.staticflickr.com/4060/4478543129_fbe644ac9d_b.jpg
  - Local file: images/lighting/L-30/L-30-1.jpg
  - Licence: CC BY-SA 2.0
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: Bekathwia
  - Source: Openverse (via flickr)
  - Why it fits: Kitchen under-cabinet lighting upgrade — task light under kitchen cabinets.
  - Verified via: Openverse API
- **Under cabinet lighting**
  - Source page: https://www.flickr.com/photos/71755445@N00/485513893
  - Direct image URL: https://live.staticflickr.com/214/485513893_8955f84908_b.jpg
  - Local file: images/lighting/L-30/L-30-2.jpg
  - Licence: CC BY-SA 2.0
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: nessman
  - Source: Openverse (via flickr)
  - Why it fits: Under-cabinet lighting — kitchen worktop lit from below the cabinets.
  - Verified via: Openverse API
- **scavolini-mood-kitchen-under-cabinet-lighting**
  - Source page: https://www.flickr.com/photos/11024830@N03/5480564635
  - Direct image URL: https://live.staticflickr.com/5138/5480564635_8b394f8148.jpg
  - Local file: images/lighting/L-30/L-30-3.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: wiccahwang
  - Source: Openverse (via flickr)
  - Why it fits: Scavolini mood kitchen under-cabinet lighting — modern kitchen task lighting.
  - Verified via: Openverse API

### L-31 — Task: boy reading by lamp vs warm vintage desk vs soft bedroom light [3.5]

Contrast: boy reading by lamp vs warm vintage desk vs soft bedroom light [3.5]
- **A Boy Reading a Book**
  - Source page: https://www.pexels.com/photo/a-boy-reading-a-book-5303557/
  - Direct image URL: https://images.pexels.com/photos/5303557/pexels-photo-5303557.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-31/L-31-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Tima Miroshnichenko
  - Source: Pexels
  - Why it fits: Young boy focused on reading at a desk filled with books and a lamp in dim lighting — reading lamp (child in shot).
  - Verified via: Pexels photo page (via browser search)
- **Cozy Desk Setup with Lamp and Bicycle**
  - Source page: https://www.pexels.com/photo/cozy-desk-setup-with-lamp-and-bicycle-33971078/
  - Direct image URL: https://images.pexels.com/photos/33971078/pexels-photo-33971078.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-31/L-31-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Ánh Đặng
  - Source: Pexels
  - Why it fits: Warm vintage workspace with a desk lamp, wooden desk and bicycle — warm desk lamp in a lived-in room.
  - Verified via: Pexels photo page (via browser search)
- **Cozy Bedroom with Wooden Furniture and Soft Light**
  - Source page: https://www.pexels.com/photo/cozy-bedroom-with-wooden-furniture-and-soft-light-35430071
  - Direct image URL: https://images.pexels.com/photos/35430071/pexels-photo-35430071.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-31/L-31-3.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Peter Vang
  - Source: Pexels
  - Why it fits: Inviting bedroom, wooden headboard and soft bedding with natural lighting — soft natural bedroom light.
  - Verified via: Pexels photo page (via browser search)

### L-32 — High ceiling: ornate golden chandelier vs modern circular chandeliers [3.6]

Contrast: ornate golden chandelier vs modern circular chandeliers [3.6]
- **Luxurious Golden Chandelier in Ornate Ceiling**
  - Source page: https://www.pexels.com/photo/luxurious-golden-chandelier-in-ornate-ceiling-34166617/
  - Direct image URL: https://images.pexels.com/photos/34166617/pexels-photo-34166617.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-32/L-32-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: J.D. Books
  - Source: Pexels
  - Why it fits: Lavish golden chandelier hanging from an intricately designed ornate ceiling — grand traditional chandelier.
  - Verified via: Pexels photo page (via browser search)
- **Contemporary Circular Pendant Light Design**
  - Source page: https://www.pexels.com/photo/contemporary-circular-pendant-light-design-36883420/
  - Direct image URL: https://images.pexels.com/photos/36883420/pexels-photo-36883420.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-32/L-32-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Antoaneta Mehandova
  - Source: Pexels
  - Why it fits: Elegant modern ceiling design with golden circular chandeliers in a spacious room — modern statement ceiling light.
  - Verified via: Pexels photo page (via browser search)
- **modern-living-room-high-ceilings (Creative Commons)**
  - Source page: https://www.flickr.com/photos/200871378@N03/53842829112
  - Direct image URL: https://live.staticflickr.com/65535/53842829112_858a5e832b_b.jpg
  - Local file: images/lighting/L-32/L-32-3.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: vcmxnajg1
  - Source: Openverse (via flickr)
  - Why it fits: Modern living room, high ceilings — tall room, ceiling light context.
  - Verified via: Openverse API

### L-33 — High ceiling: crystal chandelier vs black chandelier vs bright tall room [3.6]

Contrast: crystal chandelier vs black chandelier vs bright tall room [3.6]
- **Elegant Crystal Chandelier Ceiling View**
  - Source page: https://www.pexels.com/photo/elegant-crystal-chandelier-ceiling-view-35744584/
  - Direct image URL: https://images.pexels.com/photos/35744584/pexels-photo-35744584.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-33/L-33-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Mian Rizwan
  - Source: Pexels
  - Why it fits: Dramatic perspective of an ornate crystal chandelier from below — crystal chandelier detail.
  - Verified via: Pexels photo page (via browser search)
- **Elegant Black Chandelier with Patterned Ceiling**
  - Source page: https://www.pexels.com/photo/elegant-black-chandelier-with-patterned-ceiling-33174394/
  - Direct image URL: https://images.pexels.com/photos/33174394/pexels-photo-33174394.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-33/L-33-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Fatih Turan
  - Source: Pexels
  - Why it fits: Stylish black chandelier hanging under a decorative patterned ceiling — dark modern chandelier.
  - Verified via: Pexels photo page (via browser search)
- **modern-bright-spacious-living-room (Creative Commons)**
  - Source page: https://www.flickr.com/photos/200871378@N03/53843988088
  - Direct image URL: https://live.staticflickr.com/65535/53843988088_c55502dcc2_b.jpg
  - Local file: images/lighting/L-33/L-33-3.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: vcmxnajg1
  - Source: Openverse (via flickr)
  - Why it fits: Modern bright spacious living room — tall bright room.
  - Verified via: Openverse API

### L-34 — High ceiling: boho pendant vs classic chandelier from below vs teardrop pendants [3.6]

Contrast: boho pendant vs classic chandelier from below vs teardrop pendants [3.6]
- **Close-up of a Modern Boho Style Chandelier**
  - Source page: https://www.pexels.com/photo/close-up-of-a-modern-boho-style-chandelier-18764952/
  - Direct image URL: https://images.pexels.com/photos/18764952/pexels-photo-18764952.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-34/L-34-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Orhan Pergel
  - Source: Pexels
  - Why it fits: Contemporary boho-style woven pendant light hanging indoors — natural-material pendant, close-up.
  - Verified via: Pexels photo page (via browser search)
- **Low-Angle Shot of a Chandelier Hanging from the Ceiling**
  - Source page: https://www.pexels.com/photo/low-angle-shot-of-a-chandelier-hanging-from-the-ceiling-10126354/
  - Direct image URL: https://images.pexels.com/photos/10126354/pexels-photo-10126354.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-34/L-34-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Sami Aksu
  - Source: Pexels
  - Why it fits: Classic chandelier hanging from an intricately decorated ornate ceiling, shot from below — height emphasised.
  - Verified via: Pexels photo page (via browser search)
- **Warm, teardrop-shaped pendant lights hang from a high ceiling in a modern, light-filled venue with large glass windows and a view outside.**
  - Source page: https://wordpress.org/photos/photo/5836a2174d/
  - Direct image URL: https://pd.w.org/2026/06/5836a2174d33001c9.11668759-2048x1152.jpg
  - Local file: images/lighting/L-34/L-34-3.jpg
  - Licence: CC0 1.0
  - Licence tag: CC0 1.0
  - Photographer / author: conslb
  - Source: Openverse (via wordpress)
  - Why it fits: Warm teardrop-shaped pendant lights hang from a high ceiling in a modern interior — pendants dropping from height.
  - Verified via: Openverse API

### L-35 — High ceiling: chandelier under a sloping roof vs grand hall vs palace chandelier [3.6]

Contrast: chandelier under a sloping roof vs grand hall vs palace chandelier [3.6]
- **Chandelier Under the Sloping Roof**
  - Source page: https://www.pexels.com/photo/chandelier-under-the-sloping-roof-17393129/
  - Direct image URL: https://images.pexels.com/photos/17393129/pexels-photo-17393129.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-35/L-35-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Steven Van Elk
  - Source: Pexels
  - Why it fits: Grand chandelier illuminating the sloping ceiling of an elegant interior — chandelier under a sloped/high roof.
  - Verified via: Pexels photo page (via browser search)
- **Stair Hall, Chicago Cultural Center (Former Chicago Public Library Central Building), Michigan Avenue, Chicago, IL**
  - Source page: https://www.flickr.com/photos/59081381@N03/54191631299
  - Direct image URL: https://live.staticflickr.com/65535/54191631299_dae5955c4d_b.jpg
  - Local file: images/lighting/L-35/L-35-2.jpg
  - Licence: CC BY-SA 2.0
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: w_lemay
  - Source: Openverse (via flickr)
  - Why it fits: Stair hall, Chicago Cultural Center — grand high hall with historic lighting.
  - Verified via: Openverse API
- **Glass Chandelier on Brown Ceiling**
  - Source page: https://www.pexels.com/photo/glass-chandelier-on-brown-ceiling-3520333/
  - Direct image URL: https://images.pexels.com/photos/3520333/pexels-photo-3520333.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-35/L-35-3.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Kei Scampa
  - Source: Pexels
  - Why it fits: Opulent chandelier illuminating a richly decorated Parisian palace interior ceiling — grand historic chandelier.
  - Verified via: Pexels photo page (via browser search)

### L-36 — High ceiling: gold-and-white chandelier vs silver wireframe vs living-room ceiling [3.6]

Contrast: gold-and-white chandelier vs silver wireframe vs living-room ceiling [3.6]
- **Gold and White Chandelier Hanging on a Ceiling**
  - Source page: https://www.pexels.com/photo/gold-and-white-chandelier-hanging-on-a-ceiling-5768161/
  - Direct image URL: https://images.pexels.com/photos/5768161/pexels-photo-5768161.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-36/L-36-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: cottonbro studio
  - Source: Pexels
  - Why it fits: Luxurious vintage chandelier with crystal accents — gold-and-white traditional chandelier.
  - Verified via: Pexels photo page (via browser search)
- **Silver Metal Chandelier Hanging on White Ceiling**
  - Source page: https://www.pexels.com/photo/silver-metal-chandelier-hanging-on-white-ceiling-7190869/
  - Direct image URL: https://images.pexels.com/photos/7190869/pexels-photo-7190869.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-36/L-36-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Pavel Danilyuk
  - Source: Pexels
  - Why it fits: Stylish wireframe chandelier with exposed bulbs in a minimal indoor setting — minimal metal chandelier.
  - Verified via: Pexels photo page (via browser search)
- **320-living rm ceiling**
  - Source page: https://www.flickr.com/photos/25276517@N04/2386473842
  - Direct image URL: https://live.staticflickr.com/2247/2386473842_48336be923_b.jpg
  - Local file: images/lighting/L-36/L-36-3.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: nolaclutterbusters
  - Source: Openverse (via flickr)
  - Why it fits: Living-room ceiling — high living-room ceiling view.
  - Verified via: Openverse API

### L-37 — High ceiling: crystal chandelier vs golden chandelier on blue vs white living room [3.6]

Contrast: crystal chandelier vs golden chandelier on blue vs white living room [3.6]
- **Elegant Chandelier in a Ceiling**
  - Source page: https://www.pexels.com/photo/elegant-chandelier-in-a-ceiling-10529655/
  - Direct image URL: https://images.pexels.com/photos/10529655/pexels-photo-10529655.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-37/L-37-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Sami Aksu
  - Source: Pexels
  - Why it fits: Stunning crystal chandelier illuminating a richly decorated ornate ceiling — crystal chandelier, ornate ceiling.
  - Verified via: Pexels photo page (via browser search)
- **Golden Lights Decoration on Blue Background**
  - Source page: https://www.pexels.com/photo/golden-lights-decoration-on-blue-background-8768011/
  - Direct image URL: https://images.pexels.com/photos/8768011/pexels-photo-8768011.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-37/L-37-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Borys Zaitsev
  - Source: Pexels
  - Why it fits: Upward view of a luxurious chandelier with golden and pearl beads against a blue background — golden chandelier, coloured ceiling.
  - Verified via: Pexels photo page (via browser search)
- **File:6517.3. White Living Room.jpg**
  - Source page: https://commons.wikimedia.org/wiki/File%3A6517.3._White_Living_Room.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/d/d9/6517.3._White_Living_Room.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Local file: images/lighting/L-37/L-37-3.jpg
  - Licence: CC BY-SA 4.0
  - Licence tag: CC BY-SA 4.0
  - Photographer / author: GAlexandrova
  - Source: Wikimedia Commons
  - Why it fits: White living room — bright living room with ceiling light (from a chandelier search).
  - Verified via: Wikimedia Commons API (imageinfo extmetadata)

### L-38 — High ceiling: vintage chandelier bedroom vs modern chandelier bedroom [3.6]

Contrast: vintage chandelier bedroom vs modern chandelier bedroom [3.6]
- **A Cozy Bedroom with Hanging Chandelier on the Ceiling**
  - Source page: https://www.pexels.com/photo/a-cozy-bedroom-with-hanging-chandelier-on-the-ceiling-3743138/
  - Direct image URL: https://images.pexels.com/photos/3743138/pexels-photo-3743138.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-38/L-38-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Jesus R Gen
  - Source: Pexels
  - Why it fits: Luxurious vintage bedroom with chandelier and classic wooden furniture, warm cosy ambience — chandelier in a bedroom.
  - Verified via: Pexels photo page (via browser search)
- **A Cozy Bed with Chandelier Hanging on the Ceiling**
  - Source page: https://www.pexels.com/photo/a-cozy-bed-with-chandelier-hanging-on-the-ceiling-7546227/
  - Direct image URL: https://images.pexels.com/photos/7546227/pexels-photo-7546227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-38/L-38-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Elegant cosy modern bedroom with stylish furniture, soft lighting and decorative elements — chandelier bedroom, soft light.
  - Verified via: Pexels photo page (via browser search)

### L-39 — Low ceiling: attic bedroom with decorative lights vs minimalist attic vs beamed attic [3.7]

Contrast: attic bedroom with decorative lights vs minimalist attic vs beamed attic [3.7]
- **An interior of a Bedroom**
  - Source page: https://www.pexels.com/photo/an-interior-of-a-bedroom-7745931/
  - Direct image URL: https://images.pexels.com/photos/7745931/pexels-photo-7745931.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-39/L-39-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Serene attic bedroom featuring a balcony, TV and decorative lights — low sloping attic ceiling with decorative lights.
  - Verified via: Pexels photo page (via browser search)
- **Room attic. Smart clock home bedroom with lcd display wall.**
  - Source page: https://www.pexels.com/photo/room-attic-smart-clock-home-bedroom-with-lcd-display-wall-27083031/
  - Direct image URL: https://images.pexels.com/photos/27083031/pexels-photo-27083031.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-39/L-39-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Jakub Zerdzicki
  - Source: Pexels
  - Why it fits: Sleek minimalist attic bedroom with modern furnishings and natural lighting — low attic ceiling, natural light.
  - Verified via: Pexels photo page (via browser search)
- **Interior Design of a House Attic**
  - Source page: https://www.pexels.com/photo/interior-design-of-a-house-attic-10925539/
  - Direct image URL: https://images.pexels.com/photos/10925539/pexels-photo-10925539.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-39/L-39-3.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Andrea Davis
  - Source: Pexels
  - Why it fits: Warm attic bedroom in Stowe, Vermont with wooden beams and rustic decor — low beamed attic ceiling, warm light.
  - Verified via: Pexels photo page (via browser search)

### L-40 — Low ceiling: floral attic bedroom vs white attic bedroom vs brick-and-wood attic [3.7]

Contrast: floral attic bedroom vs white attic bedroom vs brick-and-wood attic [3.7]
- **Floral Bedroom**
  - Source page: https://www.pexels.com/photo/floral-bedroom-7746623/
  - Direct image URL: https://images.pexels.com/photos/7746623/pexels-photo-7746623.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-40/L-40-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Spacious attic bedroom featuring floral wallpaper, cosy bed and balcony view — attic bedroom, bright daylight.
  - Verified via: Pexels photo page (via browser search)
- **White Wooden Bed With White Linen and Pillows**
  - Source page: https://www.pexels.com/photo/white-wooden-bed-with-white-linen-and-pillows-7746578/
  - Direct image URL: https://images.pexels.com/photos/7746578/pexels-photo-7746578.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-40/L-40-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Inviting attic bedroom with cosy bedding and bathrobes on a white bed — attic bedroom, soft light.
  - Verified via: Pexels photo page (via browser search)
- **White Throw Pillow on Bed**
  - Source page: https://www.pexels.com/photo/white-throw-pillow-on-bed-271743/
  - Direct image URL: https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-40/L-40-3.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Pixabay
  - Source: Pexels
  - Why it fits: Warm inviting attic bedroom featuring a unique brick wall and wooden ceiling design — attic bedroom, wooden ceiling.
  - Verified via: Pexels photo page (via browser search)

### L-41 — Low ceiling: warm twin attic bedroom vs soft-light attic bedroom [3.7]

Contrast: warm twin attic bedroom vs soft-light attic bedroom [3.7]
- **Cozy Attic Bedroom in San Carlos de Bariloche**
  - Source page: https://www.pexels.com/photo/cozy-attic-bedroom-in-san-carlos-de-bariloche-34636327/
  - Direct image URL: https://images.pexels.com/photos/34636327/pexels-photo-34636327.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-41/L-41-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Franco Garcia
  - Source: Pexels
  - Why it fits: Inviting twin bedroom with a warm ambience — low attic bedroom, warm light.
  - Verified via: Pexels photo page (via browser search)
- **Dressing Gowns Folded on a Bed with White Sheets in a Hotel Room**
  - Source page: https://www.pexels.com/photo/dressing-gowns-folded-on-a-bed-with-white-sheets-in-a-hotel-room-7746574/
  - Direct image URL: https://images.pexels.com/photos/7746574/pexels-photo-7746574.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-41/L-41-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Inviting attic bedroom featuring crisp white bedding and soft natural light — attic bedroom, soft natural light.
  - Verified via: Pexels photo page (via browser search)

### L-42 — Low ceiling: bright attic living room with skylights vs bright small bedroom [3.7]

Contrast: bright attic living room with skylights vs bright small bedroom [3.7]
- **Interior of house with bed near armchairs and sofa**
  - Source page: https://www.pexels.com/photo/interior-of-house-with-bed-near-armchairs-and-sofa-7174402/
  - Direct image URL: https://images.pexels.com/photos/7174402/pexels-photo-7174402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-42/L-42-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Source: Pexels
  - Why it fits: Bright attic living room with modern furniture and skylights — low attic ceiling lit by skylights.
  - Verified via: Pexels photo page (via browser search)
- **A Bedroom With a Ceiling Fan**
  - Source page: https://www.pexels.com/photo/a-bedroom-with-a-ceiling-fan-8031926/
  - Direct image URL: https://images.pexels.com/photos/8031926/pexels-photo-8031926.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-42/L-42-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Curtis Adams
  - Source: Pexels
  - Why it fits: Modern minimalist bedroom, neutral tones, natural light and stylish decor — bright small bedroom, natural light.
  - Verified via: Pexels photo page (via browser search)

### L-43 — Low ceiling: bright small bedroom with ceiling fan vs green attic with skylight windows [3.7]

Contrast: bright small bedroom with ceiling fan vs green attic with skylight windows [3.7]
- **Gray and White Linen on Bed**
  - Source page: https://www.pexels.com/photo/gray-and-white-linen-on-bed-11438346/
  - Direct image URL: https://images.pexels.com/photos/11438346/pexels-photo-11438346.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-43/L-43-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Curtis Adams
  - Source: Pexels
  - Why it fits: Bright cosy bedroom featuring a ceiling fan, modern decor and comfortable bedding — bright small bedroom.
  - Verified via: Pexels photo page (via browser search)
- **Green Painted Wood Interior Ceiling and Wall with Glass Windows Design**
  - Source page: https://www.pexels.com/photo/green-painted-wood-interior-ceiling-and-wall-with-glass-windows-design-6485905/
  - Direct image URL: https://images.pexels.com/photos/6485905/pexels-photo-6485905.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-43/L-43-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Charl Durand
  - Source: Pexels
  - Why it fits: Low-angle shot of a green-painted attic with skylight windows providing ample natural light — genuinely shows a low/sloping ceiling lit by skylights.
  - Verified via: Pexels photo page (via browser.open, 2026-12-03 FIX) + direct URL HEAD 200

### L-44 — Low ceiling: small chandelier in a small room vs attic bedroom with sloping ceiling [3.7]

Contrast: small chandelier in a small room vs attic bedroom with sloping ceiling [3.7]
- **Renovation: small French chandelier with toile curtains**
  - Source page: https://www.flickr.com/photos/71401718@N00/2483412220
  - Direct image URL: https://live.staticflickr.com/2373/2483412220_e99b21790c_b.jpg
  - Local file: images/lighting/L-44/L-44-1.jpg
  - Licence: CC BY-NC 2.0
  - Licence tag: CC BY-NC 2.0
  - Photographer / author: Wonderlane
  - Source: Openverse (via flickr)
  - Why it fits: Renovation: small French chandelier with toile curtains — small chandelier in a small room.
  - Verified via: Openverse API
- **Attic bedroom**
  - Source page: https://www.flickr.com/photos/36256827@N08/6931858120
  - Direct image URL: https://live.staticflickr.com/5350/6931858120_8c4c837f5c_b.jpg
  - Local file: images/lighting/L-44/L-44-2.jpg
  - Licence: CC BY-NC 2.0
  - Licence tag: CC BY-NC 2.0
  - Photographer / author: felibrilu
  - Source: Openverse (via flickr)
  - Why it fits: Attic bedroom with clearly sloping ceilings on both sides and bedside lamps — genuinely shows a low ceiling (visually checked).
  - Verified via: Openverse API (2026-12-03 FIX) + image visually checked + direct URL HEAD 200

> **⚠ Subcategory 3.8 — circadian: NOT FOUND as a labelled category (FIX 2026-12-03).** No image from an allowed source is explicitly labelled 'circadian lighting'. What IS real here: L-49 (warm evening light vs morning sunlight through a bedroom window) and L-50 (morning sunlight vs warm evening window glow) are genuine morning/evening daylight-timing images. The candle and LED images in **L-45, L-46, L-47 and L-48 are mood images only** — they must not be presented as circadian evidence. Affected sets: L-45 (3 images), L-46 (3), L-47 (3), L-48 (3) — 12 mood-proxy images; L-49 and L-50 (4 images) are the daylight-timing pair sets.

### L-45 — Mood / circadian: many candles vs single candle vs group of candles [3.8]

Contrast: many candles vs single candle vs group of candles [3.8]
- **Lighted Candles in the Dark Room**
  - Source page: https://www.pexels.com/photo/lighted-candles-in-the-dark-room-10705807/
  - Direct image URL: https://images.pexels.com/photos/10705807/pexels-photo-10705807.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-45/L-45-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Michael Pointner
  - Source: Pexels
  - Why it fits: Tranquil scene of glowing candles creating a warm ambience in a dimly lit room — candlelight as the only light.
  - Verified via: Pexels photo page (via browser search)
- **A candle lit on a table in a dark room**
  - Source page: https://www.pexels.com/photo/a-candle-lit-on-a-table-in-a-dark-room-18128539/
  - Direct image URL: https://images.pexels.com/photos/18128539/pexels-photo-18128539.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-45/L-45-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Nicolás Langellotti
  - Source: Pexels
  - Why it fits: Candlelight reflecting in a dark, moody setting — single candle, moody dark room.
  - Verified via: Pexels photo page (via browser search)
- **Candles in Dark Room**
  - Source page: https://www.pexels.com/photo/candles-in-dark-room-18454118/
  - Direct image URL: https://images.pexels.com/photos/18454118/pexels-photo-18454118.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-45/L-45-3.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Esra Erdem
  - Source: Pexels
  - Why it fits: Warm atmospheric candlelight set against a dark, intimate setting — group of candles, intimate mood.
  - Verified via: Pexels photo page (via browser search)

### L-46 — Mood / circadian: single flickering candle vs solitary flame vs candles in a cosy loft apartment [3.8]

Contrast: single flickering candle vs solitary flame vs candles in a cosy loft apartment [3.8]
- **Candle in Dark Room**
  - Source page: https://www.pexels.com/photo/candle-in-dark-room-26183931/
  - Direct image URL: https://images.pexels.com/photos/26183931/pexels-photo-26183931.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-46/L-46-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Esra Erdem
  - Source: Pexels
  - Why it fits: A single candle flickers, casting shadows and reflections — single flame, shadow play.
  - Verified via: Pexels photo page (via browser search)
- **Lighted Candle in a Dark Room**
  - Source page: https://www.pexels.com/photo/lighted-candle-in-a-dark-room-7668682/
  - Direct image URL: https://images.pexels.com/photos/7668682/pexels-photo-7668682.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-46/L-46-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: M Gmeinder
  - Source: Pexels
  - Why it fits: A solitary candle flame glows warmly in the dark — minimal single-flame mood.
  - Verified via: Pexels photo page (via browser search)
- **Cozy apartment with burning candles and potted plants**
  - Source page: https://www.pexels.com/photo/cozy-apartment-with-burning-candles-and-potted-plants-6044302/
  - Direct image URL: https://images.pexels.com/photos/6044302/pexels-photo-6044302.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-46/L-46-3.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Skylar Kang
  - Source: Pexels
  - Why it fits: Warm interior shot with a brick wall, potted plants and cosy candlelight ambience — candles lighting a whole lived-in room.
  - Verified via: Pexels photo page (via browser.open, 2026-12-03 FIX) + direct URL HEAD 200

### L-47 — Mood / circadian: two candles vs close moody candle vs candles at dusk by a window [3.8]

Contrast: two candles vs close moody candle vs candles at dusk by a window [3.8]
- **Moody Candlelight with Two Wax Candles**
  - Source page: https://www.pexels.com/photo/moody-candlelight-with-two-wax-candles-39800147/
  - Direct image URL: https://images.pexels.com/photos/39800147/pexels-photo-39800147.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-47/L-47-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Jahra Tasfia Reza
  - Source: Pexels
  - Why it fits: Two burning candles emitting warm light in a dark setting — two flames, moody.
  - Verified via: Pexels photo page (via browser search)
- **Moody Candlelit Ambiance in Dark Setting**
  - Source page: https://www.pexels.com/photo/moody-candlelit-ambiance-in-dark-setting-35450923/
  - Direct image URL: https://images.pexels.com/photos/35450923/pexels-photo-35450923.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-47/L-47-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Polat Eyyüp Albayrak
  - Source: Pexels
  - Why it fits: A single lit candle with wax drippings creates a warm moody ambience in a dark setting — close moody candle.
  - Verified via: Pexels photo page (via browser search)
- **Lighted Candles near a Person Sitting near the Window**
  - Source page: https://www.pexels.com/photo/lighted-candles-near-a-person-sitting-near-the-window-10641881/
  - Direct image URL: https://images.pexels.com/photos/10641881/pexels-photo-10641881.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-47/L-47-3.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Kenzhar Sharap
  - Source: Pexels
  - Why it fits: Moody silhouette of a person indoors with lit candles on a dimly lit evening — candles + window light at dusk (person in shot).
  - Verified via: Pexels photo page (via browser search)

### L-48 — Mood / circadian: single candle on a holder vs lone flame vs coloured LED lights [3.8]

Contrast: single candle on a holder vs lone flame vs coloured LED lights [3.8]
- **Lighted Candle on Black Candle Holder**
  - Source page: https://www.pexels.com/photo/lighted-candle-on-black-candle-holder-13846926/
  - Direct image URL: https://images.pexels.com/photos/13846926/pexels-photo-13846926.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-48/L-48-1.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Soban Nasir
  - Source: Pexels
  - Why it fits: A single burning candle in a holder against a dark moody background — single candle, dark ground.
  - Verified via: Pexels photo page (via browser search)
- **Solitary Candle Flame in Darkness**
  - Source page: https://www.pexels.com/photo/solitary-candle-flame-in-darkness-34429017/
  - Direct image URL: https://images.pexels.com/photos/34429017/pexels-photo-34429017.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-48/L-48-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Ivett M
  - Source: Pexels
  - Why it fits: A single lit candle in a dark room, creating a warm ambience — lone flame in darkness.
  - Verified via: Pexels photo page (via browser search)
- **LED Lights**
  - Source page: https://www.flickr.com/photos/71661293@N00/3184551283
  - Direct image URL: https://live.staticflickr.com/3089/3184551283_468dfd7502_b.jpg
  - Local file: images/lighting/L-48/L-48-3.jpg
  - Licence: CC BY-NC-SA 2.0
  - Licence tag: CC BY-NC-SA 2.0
  - Photographer / author: JamesHolden
  - Source: Openverse (via flickr)
  - Why it fits: LED lights — coloured LED mood lighting.
  - Verified via: Openverse API

### L-49 — Mood / circadian: warm evening light vs morning sunlight through a bedroom window [3.8]

Contrast: warm evening light vs morning sunlight through a bedroom window [3.8]
- **407 Light**
  - Source page: https://www.flickr.com/photos/97373666@N00/27614165158
  - Direct image URL: https://live.staticflickr.com/784/27614165158_4e84a2e48b_b.jpg
  - Local file: images/lighting/L-49/L-49-1.jpg
  - Licence: CC BY-NC-SA 2.0
  - Licence tag: CC BY-NC-SA 2.0
  - Photographer / author: josullivan.59
  - Source: Openverse (via flickr)
  - Why it fits: Warm evening light interior — warm low evening light (title '407 Light').
  - Verified via: Openverse API
- **Bedroom Window Sunrise**
  - Source page: https://www.flickr.com/photos/37882873@N00/4153722507
  - Direct image URL: https://live.staticflickr.com/2550/4153722507_302c7a0797_b.jpg
  - Local file: images/lighting/L-49/L-49-2.jpg
  - Licence: CC BY 2.0
  - Licence tag: CC BY 2.0
  - Photographer / author: ex_magician
  - Source: Openverse (via flickr)
  - Why it fits: Orange sunrise seen through a bedroom window with blinds — genuine morning daylight in a bedroom; morning half of a morning-vs-evening daylight pair (visually checked).
  - Verified via: Openverse API (2026-12-03 FIX) + image visually checked + direct URL HEAD 200

### L-50 — Mood / circadian: morning sunlight vs warm evening window glow [3.8]

Contrast: morning sunlight vs warm evening window glow [3.8]
- **Morning Sunlight**
  - Source page: https://www.flickr.com/photos/45622933@N00/57552445
  - Direct image URL: https://live.staticflickr.com/29/57552445_dcd7229157_b.jpg
  - Local file: images/lighting/L-50/L-50-1.jpg
  - Licence: CC BY-NC 2.0
  - Licence tag: CC BY-NC 2.0
  - Photographer / author: Brimley
  - Source: Openverse (via flickr)
  - Why it fits: Morning sunlight indoors — low warm morning light (used for the circadian contrast in 3.8).
  - Verified via: Openverse API
- **Cozy Evening View Through Illuminated Window**
  - Source page: https://www.pexels.com/photo/cozy-evening-view-through-illuminated-window-29330119/
  - Direct image URL: https://images.pexels.com/photos/29330119/pexels-photo-29330119.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Local file: images/lighting/L-50/L-50-2.jpg
  - Licence: Pexels Licence (free to use)
  - Licence tag: Pexels
  - Photographer / author: Christina & Peter
  - Source: Pexels
  - Why it fits: Warm glow from a cosy interior seen through a white shuttered window against a stone wall — warm evening window glow.
  - Verified via: Pexels photo page (via browser search)
