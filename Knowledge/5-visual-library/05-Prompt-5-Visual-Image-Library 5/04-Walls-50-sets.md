# Prompt 5 — Visual Image Library: 04 Walls — 50 Sets

**Category:** Walls (Prompt 4 Cat 4) — 4.1 wall colour, 4.2 texture/finish, 4.3 wallpaper pattern scale, 4.4 panelling, 4.5 feature wall, 4.6 wall use
**Date:** 2026-12-03
**Status: 50 / 50 sets found. 100 / 100 images verified. FIXED 2026-12-03: 8 dedupe replacements, W-32/W-34 visually verified, all 100 direct URLs re-HEAD-checked, all 100 binaries downloaded to images/walls/. See _FIX-Walls-report.md.**

## Totals

| Subcategory | Sets | Images |
|---|---|---|
| 4.1 Wall colour | 9 (W-01–W-09) | 18 |
| 4.2 Texture / finish | 9 (W-10–W-18) | 18 |
| 4.3 Wallpaper pattern scale | 8 (W-19–W-26) | 16 |
| 4.4 Panelling | 8 (W-27–W-34) | 16 |
| 4.5 Feature wall | 8 (W-35–W-42) | 16 |
| 4.6 Wall use | 8 (W-43–W-50) | 16 |
| **Total** | **50** | **100** |

- **Sets found:** 50 out of 50. **Images verified:** 100 out of 100. **Not verified / excluded:** 0 counted.
- **No image is used twice.** Every set has 2 images that look clearly different (the contrast is stated in each set heading).
- **Source:** 100% Pexels. No Unsplash, Wikimedia Commons, Openverse, Pinterest, Instagram or Google Images images are counted in this file (see Method / Gaps below).

## Method (how each image was verified)

1. **Discovery:** `browser.search` queries of the form "Pexels <subject> photo" (21 searches, 2026-12-03). Each search result is a crawl of the actual Pexels photo page (crawled within the last ~1–51 days) and states the photo title, the photographer ("Photo by X on Pexels"), "License, Free", dimensions and a description. Only results that named a photographer in the crawled page text were used — results with no photographer named were excluded unless the page was then opened (see 2).
2. **Spot-check by opening the source page:** 7 Pexels photo pages were opened in full with `browser.open` and confirmed photographer, description, licence field and direct image URL: 7587827 (Max Vakhtbovych, brick wall), 12277350 (dada _design), 8580720 (RDNE Stock project), 16842764 (Filipp Romanovski), 36777936 (Curtis Adams), 12700442 (Curtis Adams), 12291710 (dada _design). The opened pages matched the search-snippet data exactly, which validates the search-snippet method for the other 93 images.
3. **Direct image URLs:** every direct URL was checked with an HTTP HEAD request on 2026-12-03 — **100/100 returned HTTP 200, content-type image/jpeg**. Direct URLs follow Pexels' standard CDN pattern `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&w=1260&h=750&dpr=1`, exactly as shown in the "Images:" footnote of the opened pages, except 16842764, where the page itself gives `.../pexels-photo-16842764/free-photo-of-shadow-on-wall.jpeg?...` (that form is used below; the standard form also returned 200).
4. **Licence:** all 100 are Pexels Licence (free to use for commercial and non-commercial purposes, no attribution required; attribution is given here anyway). Each crawled page shows "License, Free". No image is marked with a different licence.
5. **What was NOT done (original work):** no image binaries were downloaded. FIX 2026-12-03: all 100 binaries HAVE now been downloaded to `images/walls/<SET-ID>/` and verified as JPEG image data with `file`; every direct URL was re-HEAD-checked after the 8 replacements (see _FIX-Walls-report.md). No Unsplash photo could be verified — browser search for Unsplash returned almost no unsplash.com photo pages (mostly Facebook/Instagram re-posts), and Unsplash's search API returned 403, so no Unsplash image is counted. Openverse API was tried first (29 queries): it returned almost entirely Flickr / Smithsonian / Rawpixel images, which are NOT in the allowed-source list, so none of those were counted; only its Wikimedia-sourced hits would have qualified and none were needed. Wikimedia Commons API was tested and works, but Pexels alone supplied all 100 verified images, so no Wikimedia images were needed. No Pinterest, Instagram or Google Images source was used anywhere.

## Gaps and honest caveats

- **No gaps in count:** all 6 subcategories reached target (4.1: 9, 4.2: 9, 4.3: 8, 4.4: 8, 4.5: 8, 4.6: 8).
- **Thin spots (usable, but note them):**
  - **4.4 wainscoting / shiplap:** true wainscoting photos are scarce on Pexels. W-29 uses 7027849 (Curtis Adams — search text explicitly says "wainscoting"). W-32 (36777936) and W-34 (12700442) were first identified as flat-panel wainscoting / chair-rail + applied frame moulding via the Remodel Cost Hub Pexels photo-credits page; FIX 2026-12-03: both downloaded images were viewed directly and the wainscoting / chair-rail + moulding is clearly visible in each — see the VERIFIED notes on those entries. **UPDATE 2026-12-03 (verified search, see 11-Shiplap-Limewash-Verified-Search.md): shiplap FOUND (interior) — "Shiplap and gas cooktop!" by LakeMartinVoice, Flickr, CC BY 2.0, https://www.flickr.com/photos/23994900@N02/32306499807 — interior kitchen, white horizontal shiplap with shadow gaps, visually inspected. Saved as supplementary images/walls/shiplap-verified-01.jpg (600 px thumbnail; full size at the direct URL, re-download before publishing — Flickr CDN rate-limited the full download here). A second caption-verified shiplap, "Shiplap house wall" (Wikimedia, CC BY-SA 2.0), is EXTERIOR only — supplementary reference, not an interior quiz image. Core 50 sets / 100 images unchanged. W-30 still covers the closest contrast (wood panel vs concrete) inside the sets.**
  - **4.3 pattern scale:** "small repeat vs oversized motif" is covered by W-26 (bold geometric graphic vs small-repeat hotel wallpaper) and W-19 (small vs large floral), but no Pexels photo is a clean flat close-up of a single wallpaper sample at a stated scale — all are room shots, so scale is judged from the room photo.
  - **4.2 limewash / plaster:** **UPDATE 2026-12-03 (verified search, see 11-Shiplap-Limewash-Verified-Search.md): limewash still NOT FOUND (interior).** Broad search — Openverse (240 limewash results), Wikimedia intitle (1 file, exterior), Pexels search page opened (4.4K claimed, none captioned limewash), Unsplash napi (24 results, 1 hit — "old, lime washed houses", exterior street). Caption-verified limewash photos exist but ALL are exterior (Lower Brockhampton, old limewashed building, limewashed cottages Lea, lime washed houses street) or damaged ("cob wall lime wash" — peeling ruined wall, rejected on visual inspection). Best HONEST alternative, labelled NOT limewash: W-16 A "Textured Orange Wall" (matte textured mineral plaster) vs W-12 B smooth white wall — teaches mottled matte texture vs flat paint without claiming it is limewash. W-12/W-16 cover smooth plaster vs raw concrete / textured orange plaster instead.
  - **Photographer concentration:** Max Vakhtbovych shot 38 of the 100 images and Curtis Adams 9 — both are prolific Pexels interior photographers; this is a property of Pexels' interior catalogue, not a selection error. Photographers are credited per image.
  - **One title/description mismatch (flagged):** 269063 (Pixabay) is titled "Brown Wooden Panel Beside Concrete Board" but its Pexels description text mentions a brick-wall background; it is used in W-30 for the wood-panel side, per its title.
- **Quiz-use note (Prompt 3 rule):** 50 sets is a POOL. Default session is 10–15 sets, not 50 in one sitting.

## How to read each set

`W-NN Title — contrast [subcategory]` then per image: title, photographer, licence, source page link, direct image URL, and one line on why it fits. All licences are "Pexels Licence" unless stated otherwise.

---

## 4.1 Wall colour (W-01–W-09)

### W-01 Wall colour — white vs deep green [4.1]
- **A — "Interior of living room with sofa and armchair" — Rachel Claire — Pexels Licence**
  - Source page: https://www.pexels.com/photo/interior-of-living-room-with-sofa-and-armchair-5490303/
  - Direct image URL: https://images.pexels.com/photos/5490303/pexels-photo-5490303.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: plain white wall with grey sofa and circular mirrors — the light, neutral side of the contrast.
- **B — "Modern Bedroom with Green Accent Wall and Minimalist Design" — DOAN THANH BINH — Pexels Licence**
  - Source page: https://www.pexels.com/photo/modern-bedroom-with-green-accent-wall-and-minimalist-design-36887755/
  - Direct image URL: https://images.pexels.com/photos/36887755/pexels-photo-36887755.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bedroom with a full green accent wall behind the bed — the dark, saturated side of the contrast. (FIX 2026-12-03: replaced 6585606, duplicate of Colours C-31; replacement visually verified — green accent wall fills the frame.)

### W-02 Wall colour — blue vs pink [4.1]
- **A — "Blue Painted Wall" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/blue-painted-wall-7587872/
  - Direct image URL: https://images.pexels.com/photos/7587872/pexels-photo-7587872.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: empty room with flat blue painted walls and herringbone wood floor.
- **B — "Textured Pink Wall with Black Glass Window" — Gurgenidze G — Pexels Licence**
  - Source page: https://www.pexels.com/photo/textured-pink-wall-with-black-glass-window-35552628/
  - Direct image URL: https://images.pexels.com/photos/35552628/pexels-photo-35552628.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: close-up of a bold textured pink wall with a black glass-block window — warm pink against A's cool blue. (FIX 2026-12-03: replaced 7545783, duplicate of Colours C-03; replacement visually verified — pink wall fills the frame. Small photographer watermark in the top-right corner.)

### W-03 Wall colour — black vs white [4.1]
- **A — "Black Fireplace Inside Wall" — Pixabay — Pexels Licence**
  - Source page: https://www.pexels.com/photo/black-fireplace-inside-wall-276641/
  - Direct image URL: https://images.pexels.com/photos/276641/pexels-photo-276641.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: black fireplace wall in a modern living room — the darkest wall colour in the set.
- **B — "Empty Interior with White Walls and Wooden Floor" — Gustavo Galeano Maz — Pexels Licence**
  - Source page: https://www.pexels.com/photo/empty-interior-with-white-walls-and-wooden-floor-7865621/
  - Direct image URL: https://images.pexels.com/photos/7865621/pexels-photo-7865621.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: empty apartment with plain white walls and wooden flooring — the lightest wall colour.

### W-04 Wall colour — warm orange vs cool grey [4.1]
- **A — "Modern Minimalist Interior with Orange Wall" — Luk Sauvage — Pexels Licence**
  - Source page: https://www.pexels.com/photo/modern-minimalist-interior-with-orange-wall-36962664/
  - Direct image URL: https://images.pexels.com/photos/36962664/pexels-photo-36962664.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bold orange painted walls in a minimalist interior — warm, high-energy colour.
- **B — "Gray, Plain Wall Surface" — nugroho indro — Pexels Licence**
  - Source page: https://www.pexels.com/photo/gray-plain-wall-surface-17885652/
  - Direct image URL: https://images.pexels.com/photos/17885652/pexels-photo-17885652.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: plain grey wall with soft sunlight and shadows — cool, muted, near-neutral colour.

### W-05 Wall colour — light blue vs deep blue [4.1]
- **A — "Light Blue Wall with White Framed Windows" — Curtis Adams — Pexels Licence**
  - Source page: https://www.pexels.com/photo/light-blue-wall-with-white-framed-windows-8583904/
  - Direct image URL: https://images.pexels.com/photos/8583904/pexels-photo-8583904.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: pale blue wall in a sunlit empty room — light value of blue.
- **B — "Interior of modern room with blue wall decorated with mirrors" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/interior-of-modern-room-with-blue-wall-decorated-with-mirrors-6121089/
  - Direct image URL: https://images.pexels.com/photos/6121089/pexels-photo-6121089.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: saturated deep-blue accent wall with geometric mirrors — dark value of blue.

### W-06 Wall colour — pink vs lilac [4.1]
- **A — "A Bed in Pink Room" — Engin Akyurt — Pexels Licence**
  - Source page: https://www.pexels.com/photo/a-bed-in-pink-room-4170173/
  - Direct image URL: https://images.pexels.com/photos/4170173/pexels-photo-4170173.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: room bathed in pink, with pink-lit geometric wall panels — the warm pink side against B's lilac. (FIX 2026-12-03: replaced 6207819, duplicate of Colours C-12; replacement visually verified — pink walls/panels dominate the frame.)
- **B — "Bedroom for Rent with Lilac Wall and Gray Bed" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/bedroom-for-rent-with-lilac-wall-and-gray-bed-7546285/
  - Direct image URL: https://images.pexels.com/photos/7546285/pexels-photo-7546285.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: hotel bedroom with lilac painted walls — cool purple-pink against A's warm pink.

### W-07 Wall colour — green walls vs white walls [4.1]
- **A — "Two Panel Painting Of Palm Plant" — julie aagaard — Pexels Licence**
  - Source page: https://www.pexels.com/photo/two-panel-painting-of-palm-plant-1374125/
  - Direct image URL: https://images.pexels.com/photos/1374125/pexels-photo-1374125.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bedroom with green painted walls and botanical prints.
- **B — "Potted Plant Near Wooden Chairs" — kaboompics — Pexels Licence**
  - Source page: https://www.pexels.com/photo/potted-plant-near-wooden-chairs-7193571/
  - Direct image URL: https://images.pexels.com/photos/7193571/pexels-photo-7193571.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: minimalist interior with wooden chairs and a plant against a plain white wall.

### W-08 Wall colour — terracotta vs sage green [4.1]
- **A — "Olive Tree Shadow on Warm Terracotta Wall" — Ryan Klaus — Pexels Licence**
  - Source page: https://www.pexels.com/photo/olive-tree-shadow-on-warm-terracotta-wall-31868195/
  - Direct image URL: https://images.pexels.com/photos/31868195/pexels-photo-31868195.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: warm terracotta wall with an olive-branch shadow — earthy warm colour.
- **B — "Round mirror hanging above sofa in contemporary apartment" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/round-mirror-hanging-above-sofa-in-contemporary-apartment-6585623/
  - Direct image URL: https://images.pexels.com/photos/6585623/pexels-photo-6585623.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: living room with sage-green walls and a round accent mirror — muted cool green.

### W-09 Wall colour — one colour vs two-tone [4.1]
- **A — "Pink and Green Painted Wall" — Marina M — Pexels Licence**
  - Source page: https://www.pexels.com/photo/pink-and-green-painted-wall-8357132/
  - Direct image URL: https://images.pexels.com/photos/8357132/pexels-photo-8357132.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: wall painted in two colours, pink and green — a two-tone painted wall.
- **B — "Blue and White Wall with Brown Wooden Floor" — Curtis Adams — Pexels Licence**
  - Source page: https://www.pexels.com/photo/blue-and-white-wall-with-brown-wooden-floor-8583905/
  - Direct image URL: https://images.pexels.com/photos/8583905/pexels-photo-8583905.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bright empty room with blue-and-white two-tone walls — a calmer two-tone pairing against A's pink/green.

---

## 4.2 Texture / finish (W-10–W-18)

### W-10 Texture — exposed brick vs smooth painted [4.2]
- **A — "Modern Living Room Interior with a Brick Wall" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/modern-living-room-interior-with-a-brick-wall-7587827/
  - Direct image URL: https://images.pexels.com/photos/7587827/pexels-photo-7587827.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: exposed brick wall with teal sofa — rough, textured masonry. (Source page opened and verified.)
- **B — "White Paint On Wall" — La Miko — Pexels Licence**
  - Source page: https://www.pexels.com/photo/white-paint-on-wall-3616733/
  - Direct image URL: https://images.pexels.com/photos/3616733/pexels-photo-3616733.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: flat white paint on a wall, mid-renovation — smooth painted finish.

### W-11 Texture — white-painted brick vs natural brown brick [4.2]
- **A — "Minimalist Indoor White Brick Wall Background" — Timothy Huliselan — Pexels Licence**
  - Source page: https://www.pexels.com/photo/minimalist-indoor-white-brick-wall-background-32367348/
  - Direct image URL: https://images.pexels.com/photos/32367348/pexels-photo-32367348.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: white-painted brick wall — same brick texture, painted over.
- **B — "Green Bean Bag near Brown Brick Wall" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/green-bean-bag-near-brown-brick-wall-6970001/
  - Direct image URL: https://images.pexels.com/photos/6970001/pexels-photo-6970001.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: natural brown brick wall with grey couch — unpainted brick texture.

### W-12 Texture — raw concrete vs smooth white [4.2]
- **A — "Gray Concrete Wall with Doorway" — Ikbal Alahmad — Pexels Licence**
  - Source page: https://www.pexels.com/photo/gray-concrete-wall-with-doorway-11182231/
  - Direct image URL: https://images.pexels.com/photos/11182231/pexels-photo-11182231.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bare grey concrete wall and doorway — raw, unfinished surface.
- **B — "Ceramic Jars on Brown Wooden Table Near White Wall" — HIEU NGUYEN — Pexels Licence**
  - Source page: https://www.pexels.com/photo/ceramic-jars-on-brown-wooden-table-near-white-wall-11906955/
  - Direct image URL: https://images.pexels.com/photos/11906955/pexels-photo-11906955.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: serene minimalist interior with a smooth white wall behind ceramics.

### W-13 Texture — rough stone vs smooth concrete [4.2]
- **A — "A bedroom with a stone wall and a bed" — Kadir Avşar — Pexels Licence**
  - Source page: https://www.pexels.com/photo/a-bedroom-with-a-stone-wall-and-a-bed-24877168/
  - Direct image URL: https://images.pexels.com/photos/24877168/pexels-photo-24877168.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: luxury bedroom with rough natural stone walls.
- **B — "A Cozy Bed Near the Concrete Wall with Painting" — Pușcaș Adryan — Pexels Licence**
  - Source page: https://www.pexels.com/photo/a-cozy-bed-near-the-concrete-wall-with-painting-12881062/
  - Direct image URL: https://images.pexels.com/photos/12881062/pexels-photo-12881062.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bedroom with a flat, textured concrete wall — smoother and more uniform than rough stone.

### W-14 Texture — wood planks vs painted wall [4.2]
- **A — "Shadows on Wooden Wall" — Vlada Karpovich — Pexels Licence**
  - Source page: https://www.pexels.com/photo/shadows-on-wooden-wall-9969161/
  - Direct image URL: https://images.pexels.com/photos/9969161/pexels-photo-9969161.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: shadow play on a wood-plank wall — visible grain and board joints.
- **B — "Black Upright Piano Beside White Wall" — Curtis Adams — Pexels Licence**
  - Source page: https://www.pexels.com/photo/black-upright-piano-beside-white-wall-6835167/
  - Direct image URL: https://images.pexels.com/photos/6835167/pexels-photo-6835167.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: spacious living room with a flat white painted wall beside a piano.

### W-15 Texture — rustic stone vs modern stone [4.2]
- **A — "Room of Vintage House" — Jose Manuel Alvarez — Pexels Licence**
  - Source page: https://www.pexels.com/photo/room-of-vintage-house-25313617/
  - Direct image URL: https://images.pexels.com/photos/25313617/pexels-photo-25313617.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: rustic interior with old stone walls and wooden beams.
- **B — "Modern Architectural Interior with Textured Design" — Ibrahim-Can DURAN — Pexels Licence**
  - Source page: https://www.pexels.com/photo/modern-architectural-interior-with-textured-design-33852604/
  - Direct image URL: https://images.pexels.com/photos/33852604/pexels-photo-33852604.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: modern interior with a cut, textured stone wall and diagonal slats.

### W-16 Texture — rough textured plaster vs flat grey [4.2]
- **A — "Textured Orange Wall" — Edgard Motta — Pexels Licence**
  - Source page: https://www.pexels.com/photo/textured-orange-wall-8454807/
  - Direct image URL: https://images.pexels.com/photos/8454807/pexels-photo-8454807.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: close-up of a rough, grainy orange textured wall surface.
- **B — "A Gray and White Painted Bedroom with Brown Curtains and Linen" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/a-gray-and-white-painted-bedroom-with-brown-curtains-and-linen-7746082/
  - Direct image URL: https://images.pexels.com/photos/7746082/pexels-photo-7746082.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bedroom with flat grey-and-white painted walls — smooth finish against A's rough texture.

### W-17 Texture — marble vs concrete [4.2]
- **A — "Photo of the Living Room" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/photo-of-the-living-room-7587857/
  - Direct image URL: https://images.pexels.com/photos/7587857/pexels-photo-7587857.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: living room with a polished marble wall — smooth, veined stone.
- **B — "Wooden Round Sunburst Mirror on Concrete Wall" — Polina — Pexels Licence**
  - Source page: https://www.pexels.com/photo/wooden-round-sunburst-mirror-on-concrete-wall-5644272/
  - Direct image URL: https://images.pexels.com/photos/5644272/pexels-photo-5644272.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: sunburst mirror on a matte concrete wall — dull, porous concrete against polished marble.

### W-18 Texture — glass wall vs solid wall [4.2]
- **A — "Plants Growing in Room with Glass Wall" — Tobit Nazar Nieto Hernandez — Pexels Licence**
  - Source page: https://www.pexels.com/photo/plants-growing-in-room-with-glass-wall-14853819/
  - Direct image URL: https://images.pexels.com/photos/14853819/pexels-photo-14853819.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: floor-to-ceiling glass wall with plants in front of it — transparent, reflective surface. (FIX 2026-12-03: replaced 12441656, duplicate of Colours C-41; replacement visually verified — black-framed glass panes fill the frame. The 3965509 image in W-18 B is KEPT here.)
- **B — "Gray Couch with White Accent Beside White Wall" — Ksenia Chernaya — Pexels Licence**
  - Source page: https://www.pexels.com/photo/gray-couch-with-white-accent-beside-white-wall-3965509/
  - Direct image URL: https://images.pexels.com/photos/3965509/pexels-photo-3965509.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: minimalist living room with a solid white painted wall — opaque, flat surface.

---

## 4.3 Wallpaper pattern scale (W-19–W-26)

### W-19 Wallpaper — small floral vs large floral [4.3]
- **A — "White Themed Attic Bedroom with Floral Wallpaper" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/white-themed-attic-bedroom-with-floral-wallpaper-7746624/
  - Direct image URL: https://images.pexels.com/photos/7746624/pexels-photo-7746624.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bright attic bedroom with a fine, small-scale floral wallpaper.
- **B — "Vintage Bedroom with Floral Wallpaper" — Ron Lach — Pexels Licence**
  - Source page: https://www.pexels.com/photo/vintage-bedroom-with-floral-wallpaper-10397031/
  - Direct image URL: https://images.pexels.com/photos/10397031/pexels-photo-10397031.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: vintage bedroom with a larger, bolder floral wallpaper and wooden bed.

### W-20 Wallpaper — floral vs geometric [4.3]
- **A — "Cozy Bedroom with Floral Wallpaper and Metal Bed Frame" — Karolina K — Pexels Licence**
  - Source page: https://www.pexels.com/photo/cozy-bedroom-with-floral-wallpaper-and-metal-bed-frame-30857702/
  - Direct image URL: https://images.pexels.com/photos/30857702/pexels-photo-30857702.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bedroom with pale peach floral wallpaper on every wall — organic pattern. (FIX 2026-12-03: replaced 7045834, duplicate of Colours C-12; replacement visually verified — floral wallpaper covers the walls.)
- **B — "An Interior of a Bedroom" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/an-interior-of-a-bedroom-7746094/
  - Direct image URL: https://images.pexels.com/photos/7746094/pexels-photo-7746094.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bedroom with geometric wallpaper — regular, angular pattern.

### W-21 Wallpaper — geometric, small repeat vs geometric in a living room [4.3]
- **A — "An Interior of a Bedroom" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/an-interior-of-a-bedroom-7746073/
  - Direct image URL: https://images.pexels.com/photos/7746073/pexels-photo-7746073.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bedroom with a small-repeat geometric pattern wallpaper.
- **B — "Living Room Interior" — Designecologist — Pexels Licence**
  - Source page: https://www.pexels.com/photo/living-room-interior-1510173/
  - Direct image URL: https://images.pexels.com/photos/1510173/pexels-photo-1510173.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: Toronto living room with a larger-scale geometric wallpaper and contemporary decor.

### W-22 Wallpaper — bold stripes vs subtle stripes [4.3]
- **A — "Cozy Room with Vibrant Striped Wallpaper" — ilayda 0700 — Pexels Licence**
  - Source page: https://www.pexels.com/photo/cozy-room-with-vibrant-striped-wallpaper-28479942
  - Direct image URL: https://images.pexels.com/photos/28479942/pexels-photo-28479942.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: vibrant orange-and-red striped wallpaper in a cosy corner — bold, high-contrast stripes.
- **B — "Interior of stylish corridor with mirror" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/interior-of-stylish-corridor-with-mirror-6903247/
  - Direct image URL: https://images.pexels.com/photos/6903247/pexels-photo-6903247.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: hallway with pale, subtle striped wallpaper and a mirrored wardrobe.

### W-23 Wallpaper — botanical mural vs botanical accent [4.3]
- **A — "Decorative Wallpaper in Cafe" — Zeynep Hız — Pexels Licence**
  - Source page: https://www.pexels.com/photo/decorative-wallpaper-in-cafe-19130865/
  - Direct image URL: https://images.pexels.com/photos/19130865/pexels-photo-19130865.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: café interior with a large botanical-and-bird mural covering the wall.
- **B — "Bathroom interior with shower near colorful wall with shelf" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/bathroom-interior-with-shower-near-colorful-wall-with-shelf-6538897/
  - Direct image URL: https://images.pexels.com/photos/6538897/pexels-photo-6538897.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bathroom with a single botanical-themed accent wall beside the shower.

### W-24 Wallpaper — dark pattern vs light pattern [4.3]
- **A — "Luxurious Vintage Headboard with Striped Wall" — Dmitry Alexandrovich — Pexels Licence**
  - Source page: https://www.pexels.com/photo/luxurious-vintage-headboard-with-striped-wall-29239105/
  - Direct image URL: https://images.pexels.com/photos/29239105/pexels-photo-29239105.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: vintage headboard against a dark brown striped/patterned wall.
- **B — "A Gray and White Painted Bedroom with Double Bed" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/a-gray-and-white-painted-bedroom-with-double-bed-7746084/
  - Direct image URL: https://images.pexels.com/photos/7746084/pexels-photo-7746084.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: hotel room with a pale, light patterned wallpaper.

### W-25 Wallpaper — subtle beige vs bold geometric [4.3]
- **A — "Neural Colour Bedroom with Cushions on a Bed" — Lisa Anna — Pexels Licence**
  - Source page: https://www.pexels.com/photo/neural-colour-bedroom-with-cushions-on-a-bed-19878512/
  - Direct image URL: https://images.pexels.com/photos/19878512/pexels-photo-19878512.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bedroom with subtle beige wallpaper and soft textiles — low-contrast pattern.
- **B — "Bedroom with bed and cupboard" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/bedroom-with-bed-and-cupboard-6903252/
  - Direct image URL: https://images.pexels.com/photos/6903252/pexels-photo-6903252.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bedroom with bold geometric wallpaper and wooden furniture.

### W-26 Wallpaper — oversized motif vs tiny repeat [4.3]
- **A — "Geometric Graphic Design" — Sonny Sixteen — Pexels Licence**
  - Source page: https://www.pexels.com/photo/geometric-graphic-design-15035564/
  - Direct image URL: https://images.pexels.com/photos/15035564/pexels-photo-15035564.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: oversized, bold geometric colour blocks across a wall and ceiling — very large pattern scale.
- **B — "Beds in Room" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/beds-in-room-7746071/
  - Direct image URL: https://images.pexels.com/photos/7746071/pexels-photo-7746071.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: hotel room with a small-repeat modern geometric wallpaper — fine pattern scale.

---

## 4.4 Panelling (W-27–W-34)

### W-27 Panelling — full wood panelling vs plain white wall [4.4]
- **A — "Brown Walls and Bed in Bedroom" — Stephen Leonardi — Pexels Licence**
  - Source page: https://www.pexels.com/photo/brown-walls-and-bed-in-bedroom-18657166/
  - Direct image URL: https://images.pexels.com/photos/18657166/pexels-photo-18657166.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: mid-century bedroom with wood panelling on all walls — full wood panelling. (FIX 2026-12-03: replaced 6585764, duplicate of Layout LA-42; replacement visually verified — wood-panelled walls on every side of the room.)
- **B — "White Sofa Beside White Wall" — RDNE Stock project — Pexels Licence**
  - Source page: https://www.pexels.com/photo/white-sofa-beside-white-wall-8580720/
  - Direct image URL: https://images.pexels.com/photos/8580720/pexels-photo-8580720.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: minimalist living room with a plain white wall — no panelling at all. (Source page opened and verified.)

### W-28 Panelling — dark wood vs light wood [4.4]
- **A — "Brown Walls in Room with Windows and Couch" — Stephen Leonardi — Pexels Licence**
  - Source page: https://www.pexels.com/photo/brown-walls-in-room-with-windows-and-couch-18657165/
  - Direct image URL: https://images.pexels.com/photos/18657165/pexels-photo-18657165.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: mid-century living room with dark brown wood panelling.
- **B — "Interior of living room with TV" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/interior-of-living-room-with-tv-7031733/
  - Direct image URL: https://images.pexels.com/photos/7031733/pexels-photo-7031733.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: living room with light wood accents and panelling around the TV wall.

### W-29 Panelling — wainscoting vs full-height panelling [4.4]
- **A — "A Hallway with Hardwood Floor" — Curtis Adams — Pexels Licence**
  - Source page: https://www.pexels.com/photo/a-hallway-with-hardwood-floor-7027849/
  - Direct image URL: https://images.pexels.com/photos/7027849/pexels-photo-7027849.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: hallway/room with wainscoting (lower-wall panelling) and hardwood floors — panelling only to chair-rail height.
- **B — "Interior of Coffee Shop With Wooden Panelled Walls" — Batuhan Kocabaş — Pexels Licence**
  - Source page: https://www.pexels.com/photo/interior-of-coffee-shop-with-wooden-panelled-walls-18577402/
  - Direct image URL: https://images.pexels.com/photos/18577402/pexels-photo-18577402.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: coffee shop with wooden panelling running the full height of the walls.

### W-30 Panelling — wood panel vs concrete wall [4.4]
- **A — "Brown Wooden Panel Beside Concrete Board" — Pixabay — Pexels Licence**
  - Source page: https://www.pexels.com/photo/brown-wooden-panel-beside-concrete-board-269063/
  - Direct image URL: https://images.pexels.com/photos/269063/pexels-photo-269063.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: brown wooden wall panel beside a concrete board — wood panelling as a surface. NOTE: Pexels' description text for this photo mentions a brick-wall background, which does not match its title; used here for the wood-panel side per its title.
- **B — "Shadow on Wall" — Filipp Romanovski — Pexels Licence**
  - Source page: https://www.pexels.com/photo/shadow-on-wall-16842764/
  - Direct image URL: https://images.pexels.com/photos/16842764/pexels-photo-16842764/free-photo-of-shadow-on-wall.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: shadow play on a dark, bare concrete interior wall — no panelling. (Source page opened and verified; direct URL is the exact form given on that page.)

### W-31 Panelling — panelled feature wall vs historic panelled room [4.4]
- **A — "Modern living room with stylish interior" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/modern-living-room-with-stylish-interior-6487969/
  - Direct image URL: https://images.pexels.com/photos/6487969/pexels-photo-6487969.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: modern living room with a single wooden accent/panelled wall behind the TV.
- **B — "Furniture in Vintage Mansion Room" — Berna — Pexels Licence**
  - Source page: https://www.pexels.com/photo/furniture-in-vintage-mansion-room-17154479/
  - Direct image URL: https://images.pexels.com/photos/17154479/pexels-photo-17154479.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: vintage mansion room with traditional wood panelling / wainscoting throughout.

### W-32 Panelling — painted white panelling vs natural wood panelling [4.4]
- **A — "Cozy Modern Living Room Interior Design" — Curtis Adams — Pexels Licence**
  - Source page: https://www.pexels.com/photo/36777936/
  - Direct image URL: https://images.pexels.com/photos/36777936/pexels-photo-36777936.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: living room with white flat-panel wainscoting. VERIFIED 2026-12-03 (FIX): the downloaded image was viewed directly — white flat-panel wainscoting with a chair rail and rectangular panels is clearly visible on the lower walls behind and beside the brown leather sofa, on the left wall and the back wall. Pexels' own caption is generic ("Elegant modern living room with brown leather sofa and gray armchairs"); the wainscoting identification was first taken from the Remodel Cost Hub Pexels photo-credits page and is now confirmed by direct visual inspection of the image itself.
- **B — "Comfortable couch and TV set in living room decorated with wooden walls and creative lamps" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/comfortable-couch-and-tv-set-in-living-room-decorated-with-wooden-walls-and-creative-lamps-6585760/
  - Direct image URL: https://images.pexels.com/photos/6585760/pexels-photo-6585760.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: living room with natural, unpainted wooden walls.

### W-33 Panelling — geometric wall panels vs plain panels [4.4]
- **A — "Modern Cafe Interior with Stylish Seating" — Misbaa eri — Pexels Licence**
  - Source page: https://www.pexels.com/photo/modern-cafe-interior-with-stylish-seating-34658223/
  - Direct image URL: https://images.pexels.com/photos/34658223/pexels-photo-34658223.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: café with geometric wall panels — patterned, three-dimensional panelling.
- **B — "Elegant Coat Racks Against Modern Wall Decor" — Zulfugar Karimov — Pexels Licence**
  - Source page: https://www.pexels.com/photo/elegant-coat-racks-against-modern-wall-decor-33686611/
  - Direct image URL: https://images.pexels.com/photos/33686611/pexels-photo-33686611.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: coat racks in front of a flat, plain panelled wall — simple rectangular panels.

### W-34 Panelling — chair-rail moulding vs coloured panels [4.4]
- **A — "The Interior of the Dining Room of a House" — Curtis Adams — Pexels Licence**
  - Source page: https://www.pexels.com/photo/12700442/
  - Direct image URL: https://images.pexels.com/photos/12700442/pexels-photo-12700442.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: dining room with chair rail and applied frame moulding below it. VERIFIED 2026-12-03 (FIX): the downloaded image was viewed directly — a white chair rail runs around the dining room at about 1 m height, with rectangular applied frame moulding visible below it on the side walls. Pexels' own caption is generic ("Stylish dining room featuring minimalist design, wooden table, and modern lighting"); the moulding identification was first taken from the Remodel Cost Hub Pexels photo-credits page and is now confirmed by direct visual inspection of the image itself.
- **B — "Abstract Photo of Yellow and Blue Doors" — Jan van der Wolf — Pexels Licence**
  - Source page: https://www.pexels.com/photo/abstract-photo-of-yellow-and-blue-doors-19563078
  - Direct image URL: https://images.pexels.com/photos/19563078/pexels-photo-19563078.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: vibrant yellow-and-blue panelled wall surfaces — coloured, painted panels.

---

## 4.5 Feature wall (W-35–W-42)

### W-35 Feature wall — one bold accent vs all-neutral [4.5]
- **A — "A Wooden Table with Green Plants Near the Mirror" — Andrea Davis — Pexels Licence**
  - Source page: https://www.pexels.com/photo/a-wooden-table-with-green-plants-near-the-mirror-13067768/
  - Direct image URL: https://images.pexels.com/photos/13067768/pexels-photo-13067768.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bedroom with dark green walls and a large round mirror — a single bold green accent wall. (FIX 2026-12-03: replaced 36025792, duplicate of Colours C-03; replacement visually verified — dark green wall behind the desk and mirror.)
- **B — "White Wooden Cabinet Beside White Wall" — dada _design — Pexels Licence**
  - Source page: https://www.pexels.com/photo/white-wooden-cabinet-beside-white-wall-12291710/
  - Direct image URL: https://images.pexels.com/photos/12291710/pexels-photo-12291710.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: minimalist living room with plain white walls and no accent wall. (Source page opened and verified.)

### W-36 Feature wall — brick feature vs painted feature [4.5]
- **A — "Modern loft room and kitchen interior with furniture and artwork" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/modern-loft-room-and-kitchen-interior-with-furniture-and-artwork-7018247/
  - Direct image URL: https://images.pexels.com/photos/7018247/pexels-photo-7018247.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: loft living room with an exposed brick feature wall.
- **B — "A Contemporary Bedroom with a Wooden Floor" — Andrea Davis — Pexels Licence**
  - Source page: https://www.pexels.com/photo/a-contemporary-bedroom-with-a-wooden-floor-5411779/
  - Direct image URL: https://images.pexels.com/photos/5411779/pexels-photo-5411779.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bedroom with a painted green accent wall — colour, not masonry, as the feature.

### W-37 Feature wall — gallery wall vs single artwork [4.5]
- **A — "Artistic Gallery Wall with Mixed Frames and Artwork" — Đan Thy Nguyễn Mai — Pexels Licence**
  - Source page: https://www.pexels.com/photo/artistic-gallery-wall-with-mixed-frames-and-artwork-32559174/
  - Direct image URL: https://images.pexels.com/photos/32559174/pexels-photo-32559174.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: a whole wall covered with a mixed-frame gallery.
- **B — "Modern simple frame hanging on wall between windows" — Monstera Production — Pexels Licence**
  - Source page: https://www.pexels.com/photo/modern-simple-frame-hanging-on-wall-between-windows-6373518/
  - Direct image URL: https://images.pexels.com/photos/6373518/pexels-photo-6373518.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: a single framed artwork alone on a wall between windows.

### W-38 Feature wall — sparse gallery vs grid gallery [4.5]
- **A — "2 Black and White Wall Mounted Board" — cottonbro studio — Pexels Licence**
  - Source page: https://www.pexels.com/photo/2-black-and-white-wall-mounted-board-4067758/
  - Direct image URL: https://images.pexels.com/photos/4067758/pexels-photo-4067758.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: just two black frames on a white wall — a minimal, sparse gallery.
- **B — "White empty frames hanging on wall" — Angela Roma — Pexels Licence**
  - Source page: https://www.pexels.com/photo/white-empty-frames-hanging-on-wall-7319318/
  - Direct image URL: https://images.pexels.com/photos/7319318/pexels-photo-7319318.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: six white frames arranged in a regular grid on a pastel wall.

### W-39 Feature wall — mirror feature vs art feature [4.5]
- **A — "Mirrors reflecting interior of modern lounge" — Rachel Claire — Pexels Licence**
  - Source page: https://www.pexels.com/photo/mirrors-reflecting-interior-of-modern-lounge-5490357/
  - Direct image URL: https://images.pexels.com/photos/5490357/pexels-photo-5490357.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: living room where mirrors are the wall feature, reflecting the room.
- **B — "Artworks on White Wall" — Rachel Claire — Pexels Licence**
  - Source page: https://www.pexels.com/photo/artworks-on-white-wall-6127445/
  - Direct image URL: https://images.pexels.com/photos/6127445/pexels-photo-6127445.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: white wall used as a feature for a group of colourful artworks.

### W-40 Feature wall — TV on white vs TV on brick [4.5]
- **A — "Black Flat Screen Tv Mounted On White Wall" — JCR — Pexels Licence**
  - Source page: https://www.pexels.com/photo/black-flat-screen-tv-mounted-on-white-wall-3016428/
  - Direct image URL: https://images.pexels.com/photos/3016428/pexels-photo-3016428.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: flat-screen TV mounted on a plain white wall (photographer credited on Pexels as "Photos by JCR").
- **B — "Black Flat Screen Tv Hanging on the White Wall" — kaboompics — Pexels Licence**
  - Source page: https://www.pexels.com/photo/black-flat-screen-tv-hanging-on-the-white-wall-5202925/
  - Direct image URL: https://images.pexels.com/photos/5202925/pexels-photo-5202925.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: smart TV on a wall in a living room with an exposed brick wall — TV as feature on brick.

### W-41 Feature wall — stone feature vs marble feature [4.5]
- **A — "Wooden Walls and Stone Wall with Windows around" — Diana GP — Pexels Licence**
  - Source page: https://www.pexels.com/photo/wooden-walls-and-stone-wall-with-windows-around-17531832/
  - Direct image URL: https://images.pexels.com/photos/17531832/pexels-photo-17531832.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: atrium with a full natural stone feature wall and skylight.
- **B — "Modern Design Living Room with Marble Wall Accent" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/modern-design-living-room-with-marble-wall-accent-6920454/
  - Direct image URL: https://images.pexels.com/photos/6920454/pexels-photo-6920454.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: living room with a polished marble accent wall behind the TV.

### W-42 Feature wall — dark feature vs light feature [4.5]
- **A — "Furniture and decorative items in dark room" — Olena Bohovyk — Pexels Licence**
  - Source page: https://www.pexels.com/photo/furniture-and-decorative-items-in-dark-room-5686479/
  - Direct image URL: https://images.pexels.com/photos/5686479/pexels-photo-5686479.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: dark, moody room with a green velvet chair — dark feature wall atmosphere.
- **B — "Contemporary Living Room Design" — Curtis Adams — Pexels Licence**
  - Source page: https://www.pexels.com/photo/contemporary-living-room-design-8186487/
  - Direct image URL: https://images.pexels.com/photos/8186487/pexels-photo-8186487.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bright, spacious contemporary living room with pale walls, tall windows and built-in shelving — light feature wall. (FIX 2026-12-03: replaced 7546557, duplicate of Colours C-08; replacement visually verified — bright, light-walled living room.)

---

## 4.6 Wall use (W-43–W-50)

### W-43 Wall use — floating shelves vs built-in bookshelves [4.6]
- **A — "Shelves on Green Wall in Room" — Avery Arwood — Pexels Licence**
  - Source page: https://www.pexels.com/photo/shelves-on-green-wall-in-room-19109111/
  - Direct image URL: https://images.pexels.com/photos/19109111/pexels-photo-19109111.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: floating shelves with books, plants and carafes on a green wall.
- **B — "Books on Shelves in a Living Room" — Stephen Leonardi — Pexels Licence**
  - Source page: https://www.pexels.com/photo/books-on-shelves-in-a-living-room-18657158/
  - Direct image URL: https://images.pexels.com/photos/18657158/pexels-photo-18657158.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: sunlit living room with full wooden bookshelves — wall used as a library.

### W-44 Wall use — shelves for books vs shelves for decor [4.6]
- **A — "Weathered brick wall with classic shelves with books and stationery" — Charlotte May — Pexels Licence**
  - Source page: https://www.pexels.com/photo/weathered-brick-wall-with-classic-shelves-with-books-and-stationery-5824541/
  - Direct image URL: https://images.pexels.com/photos/5824541/pexels-photo-5824541.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: wall shelves holding books and stationery against a brick wall — storage use.
- **B — "Pottery on a Wall Shelf" — Ksenia Chernaya — Pexels Licence**
  - Source page: https://www.pexels.com/photo/pottery-on-a-wall-shelf-6615807/
  - Direct image URL: https://images.pexels.com/photos/6615807/pexels-photo-6615807.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: minimalist wall shelves displaying ceramic vases and sculptures — display use.

### W-45 Wall use — TV on wall vs pictures on wall [4.6]
- **A — "A Flat Screen Tv Mounted on Wall Over a Wooden Console" — yair elgazar — Pexels Licence**
  - Source page: https://www.pexels.com/photo/a-flat-screen-tv-mounted-on-wall-over-a-wooden-console-6020432/
  - Direct image URL: https://images.pexels.com/photos/6020432/pexels-photo-6020432.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: wall used to mount a flat-screen TV over a wooden console.
- **B — "Picture Frames Hanging on the Wall" — Dastan Khdir — Pexels Licence**
  - Source page: https://www.pexels.com/photo/picture-frames-hanging-on-the-wall-5905067/
  - Direct image URL: https://images.pexels.com/photos/5905067/pexels-photo-5905067.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: green wall used to hang picture frames and plants — same wall, different use.

### W-46 Wall use — single frame vs many frames [4.6]
- **A — "A Wall Mounted Frame Beside a Vase with Green Plant" — PNW Production — Pexels Licence**
  - Source page: https://www.pexels.com/photo/a-wall-mounted-frame-beside-a-vase-with-green-plant-8490172/
  - Direct image URL: https://images.pexels.com/photos/8490172/pexels-photo-8490172.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: one blank frame on a wall beside a plant and shelves — minimal use.
- **B — "Frames Hanging on the Wall" — Pavel Danilyuk — Pexels Licence**
  - Source page: https://www.pexels.com/photo/frames-hanging-on-the-wall-7120851/
  - Direct image URL: https://images.pexels.com/photos/7120851/pexels-photo-7120851.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: many frames arranged across a wall with decor — maximal use.

### W-47 Wall use — mirror vs picture frames [4.6]
- **A — "Vertical Mirror in Wooden Room" — Jonathan Borba — Pexels Licence**
  - Source page: https://www.pexels.com/photo/vertical-mirror-in-wooden-room-19737862/
  - Direct image URL: https://images.pexels.com/photos/19737862/pexels-photo-19737862.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: large vertical mirror on a wooden wall — wall used to reflect light and space.
- **B — "Wooden Picture Frames Hanging on the White Wall" — Polina — Pexels Licence**
  - Source page: https://www.pexels.com/photo/wooden-picture-frames-hanging-on-the-white-wall-5644331/
  - Direct image URL: https://images.pexels.com/photos/5644331/pexels-photo-5644331.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: wooden picture frames arranged on a white wall — wall used to display pictures.

### W-48 Wall use — empty shelves vs full shelves [4.6]
- **A — "Creative room with tables and chairs and empty shelves" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/creative-room-with-tables-and-chairs-and-empty-shelves-7195521/
  - Direct image URL: https://images.pexels.com/photos/7195521/pexels-photo-7195521.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: living room with geometric wall shelves left mostly empty.
- **B — "Interior of contemporary living room with comfortable couch and decorated shelves" — furkanfdemir — Pexels Licence**
  - Source page: https://www.pexels.com/photo/interior-of-contemporary-living-room-with-comfortable-couch-and-decorated-shelves-6309980/
  - Direct image URL: https://images.pexels.com/photos/6309980/pexels-photo-6309980.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: living room with the same kind of wall shelves fully decorated with books and objects.

### W-49 Wall use — red shelves vs wooden shelves [4.6]
- **A — "Modern red shelves on wall in room" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/modern-red-shelves-on-wall-in-room-6899391/
  - Direct image URL: https://images.pexels.com/photos/6899391/pexels-photo-6899391.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: bold red shelving with curved geometric elements — shelves as a colour statement.
- **B — "Simple modern room with table and shelves" — Max Vakhtbovych — Pexels Licence**
  - Source page: https://www.pexels.com/photo/simple-modern-room-with-table-and-shelves-5998060/
  - Direct image URL: https://images.pexels.com/photos/5998060/pexels-photo-5998060.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: plain wooden wall shelves in a simple modern room — shelves as quiet storage.

### W-50 Wall use — bare wall vs dressed wall [4.6]
- **A — "Gray Sofa Beside White Wall" — dada _design — Pexels Licence**
  - Source page: https://www.pexels.com/photo/gray-sofa-beside-white-wall-12277350/
  - Direct image URL: https://images.pexels.com/photos/12277350/pexels-photo-12277350.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: grey sofa against a completely bare white wall — wall left unused. (Source page opened and verified.)
- **B — "Shelves with various decorations in room" — Rachel Claire — Pexels Licence**
  - Source page: https://www.pexels.com/photo/shelves-with-various-decorations-in-room-4857781/
  - Direct image URL: https://images.pexels.com/photos/4857781/pexels-photo-4857781.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence tag: Pexels
  - Why it fits: living room wall fully dressed with a bookshelf, plants and decor.

---

## End of file

- Sets: 50/50. Images verified: 100/100. All Pexels Licence, all with named photographer, all source pages and direct image URLs listed above.
- No image appears in more than one set. No unverified image is counted as Found.
- Sources NOT used in this file: Unsplash (could not verify any photo — search returned no usable unsplash.com photo pages and its search API returned 403), Wikimedia Commons (API tested and working, but not needed — Pexels supplied all 100), Openverse (returned almost entirely Flickr/Smithsonian/Rawpixel, which are outside the allowed-source list, so none counted).
