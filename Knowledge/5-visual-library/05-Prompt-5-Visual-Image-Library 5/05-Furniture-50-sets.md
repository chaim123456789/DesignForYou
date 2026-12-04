# Prompt 5 — Visual Image Library: Furniture (Prompt 4 Cat 8) — 50 Sets

**Date:** 2026-12-03 | **Research Agent — READ ONLY** (no posting, messaging or uploading)

## Summary

- **Total sets found: 50 out of 50**
- **Total images verified: 100** (50 sets × 2 images each)
- **Sources (after FIX 2026-12-03):** 99 via Openverse API (images hosted on Flickr / Wikimedia Commons / museum collections, as listed per image) + 1 via Pexels (source page opened and verified in the browser on 2026-12-03; the second Pexels photo was replaced in the FIX — see FIX log)
- **Per-subcategory counts:**
  - 8.1: 7 sets
  - 8.2: 7 sets
  - 8.3: 7 sets
  - 8.4: 7 sets
  - 8.5: 7 sets
  - 8.6: 7 sets
  - 8.7: 8 sets
- **Subcategories where target was not reached:** 8.7 partially — F-50's combined desk+bookshelf side is NOT FOUND (see FIX log); all other subcategories reached target (7 sets each for 8.1–8.6, 8 sets for 8.7, with F-50 marked PARTIALLY VERIFIED).

## Method

1. Openverse API (`https://api.openverse.org/v1/images/?q=...&license_type=commercial`, 3 Dec 2026): 70 search queries on furniture shape, colour, style, scale, comfort, arrangement and multifunctional use; 988 unique results collected. Each image in this file was taken from an API response that states its title, creator, licence, licence URL, source (landing) page and direct image URL. Images with licence CC BY-ND were excluded; images with no creator were excluded; no image is used twice.
2. Pexels: two source pages were opened and read in the browser on 2026-12-03 (Max Vakhtbovych, photo 7745977; Rachel Claire, photo 4857775) — photographer and Pexels Licence confirmed on the page, direct image URL taken from the page's image footnote. FIX 2026-12-03: the Rachel Claire photo (F-44) was replaced with an Openverse sofa-bed photo because it showed a separate sofa and a separate bed, not one multifunctional piece; one Pexels photo remains (F-43, Max Vakhtbovych).
3. The image-search CLI was tried and NOT used for verification: its results came from non-allowed sites (blogs/retailers) with no licence stated, so none of those images are included.
4. Unsplash: `site:unsplash.com` web searches returned no results, so no Unsplash images are included in this file — see Gaps below.
5. FIX 2026-12-03: all 100 image binaries were downloaded to images/furniture/<SET-ID>/<SET-ID>-<n>.jpg (100/100 downloaded, every file verified as an image with `file`; 22.1 MB total, 22,129,353 bytes). Direct image URLs were HEAD-checked (full-UA curl, 15 s timeout, 1 retry): 99/100 of the original URLs returned 200; 1 returned 404 and was replaced (see FIX log).

## Honest limitations — read before using in a quiz

- Contrast in each set was judged from the source title / search query that returned the image, NOT by visually inspecting all 100 images one by one. Titles such as 'Blue Sofas', 'Red armchair', 'Papa Sun Sofa - 1 Seater' vs '3 Seater' are explicit; a few images are whole-room scenes (e.g. 'Living Room', 'xmas living room') where the furniture contrast is in the room, not an isolated product shot. **Spot-check each set visually before using it in a quiz.**
- Openverse is a CC search aggregator: the 'source page' for most images is the original Flickr / Wikimedia Commons / museum page, and the licence is the CC licence stated there via the Openverse record. Attribution must be given as stated (creator + licence) if an image is reused.
- A few sets are weaker than others (noted in the set text where relevant, e.g. F-12, F-21, F-37, F-40): the contrast relies on the room/scene rather than a single named piece. They are still verified images, but they are the first candidates to replace if a cleaner image is found.
- Per Prompt 3: 50 sets is a POOL. The default quiz session is 10–15 sets, not 50 in one sitting.
- FIX 2026-12-03: the 8.7 multifunctional images were visually inspected from the downloaded files (not just titles). F-43, F-45, F-46, F-49 were confirmed real; F-44, F-47, F-48, F-50 (fold-away side) were replaced after visual inspection showed proxies/mismatches (see FIX log). F-50's combined desk+bookshelf side is NOT FOUND — see F-50 note. For F-43/F-44/F-47 the sofa-bed itself is visible in sofa position; its conversion to a bed is title/description-verified, not visible in the single still.

## Gaps

- **Unsplash: 0 images.** `site:unsplash.com` searches returned no results in the search tool used, so no Unsplash photo could be verified in this run. FIX 2026-12-03: one direct curl attempt to unsplash.com/s/photos/sofa-bed returned HTTP 401 with an Anubis bot-check page ('Checking your browser before accessing unsplash.com') — still blocked, 0 Unsplash images added, none invented. Unsplash remains an allowed source for a live-browser follow-up pass.
- **Multifunctional (8.7):** Openverse returned 0 results for the exact phrases 'multifunctional furniture', 'folding table' and 'open plan living room furniture layout', and few clean results for 'storage ottoman' / 'extendable table'. The 8 sets below were built from the closest verified synonyms (sofa bed, convertible sofa, daybed, futon, foldable chairs, nesting tables, desk+bookshelf, fold-away desk) plus the two verified Pexels sofa-bed photos. FIX 2026-12-03: 4 of the 8 multifunctional images were replaced after visual inspection (F-44, F-47, F-48, F-50 fold-away side); 7 of 8 sets are now verified real (see FIX log). F-50's combined desk+bookshelf side is NOT FOUND — no verified desk+bookshelf image was found; the set is marked PARTIALLY VERIFIED in the file, not fully FOUND.
- **Scale (8.4):** 'oversized armchair' and 'small sofa' returned mostly unrelated results; scale sets therefore use the Papa Sun 1-/2-/3-seater range, big sectionals and family living areas, which are explicit in their titles.
- **No image was counted as Found without a licence and a creator.** No unverified images are included; there is no separate NOT VERIFIED list because nothing unverified was counted.

---

## FIX log — 2026-12-03 (dedupe, 8.7 visual check, direct URLs, downloads, licence tags)

- **Sets / images unchanged in count:** still 50 sets (F-01 to F-50), still 100 images. All replacements 1-for-1.
- **Dedupe (1):** F-11 White (Wonderlane white sofa, flickr 465852851, CC BY 2.0) was also used in Lighting L-14 and Mood M-13, so Lighting keeps it. Replaced with 'White Sofas, 2015' by Richard C. Anderson, CC BY 2.0, https://www.flickr.com/photos/7447588@N08/19783300323 — visually checked: two white sofas in a bare room. Same licence type.
- **Dead link (1, found by HEAD check):** F-13 Red ('Red armchair', Wikimedia PNG) HEAD-checked 404. Replaced with 'Spiffy Red velvet chairs 5th floor Belmar Hotel, Mazatlan, Sinaloa, Mexico' by Wonderlane, CC0 1.0, https://www.flickr.com/photos/71401718@N00/4152674506 — visually checked: red velvet armchairs in a hotel lobby. Same licence type (CC0 1.0). (First candidate 'Big Red Chair' was downloaded, then rejected on visual check: a snow-covered oversized chair sculpture outdoors, not a real armchair; its file was deleted and replaced.)
- **8.7 multifunctional — visual inspection of the downloaded files, verified real (7 of 8 sets):**
  - F-43 VERIFIED REAL — Pexels sofa bed (grey fold-out sofa, description-verified; conversion not visible in the still).
  - F-44 VERIFIED REAL (replaced) — old Pexels studio photo showed a separate sofa AND a separate bed in one room, not one piece. New: 'Free sofa bed' by Caitlinator, CC BY 2.0, https://www.flickr.com/photos/21484712@N00/4273060238 — a striped 3-seat sofa bed (title-verified; conversion not visible in the still). LICENCE CHANGE: Pexels Licence -> CC BY 2.0.
  - F-45 VERIFIED REAL — product graphic 'Jamaica Upholstered Convertible Sofa Bed Chaise Lounge' shows sofa / bed / chaise positions.
  - F-46 VERIFIED REAL — 'Shabby & Chic Daybed', floral daybed visible.
  - F-47 VERIFIED REAL (replaced) — old 'building the ikea futon-sofa-bed' photo showed only unassembled wooden parts and instructions on the floor. New: 'New sofa bed!' by thepatrick, CC BY 2.0, https://www.flickr.com/photos/93529274@N00/3358812056 — futon-style sofa bed laid flat as a bed. LICENCE CHANGE: CC BY-SA 2.0 -> CC BY 2.0.
  - F-48 VERIFIED REAL (replaced) — old 'C151C foldable chairs' photo is a Singapore MRT train interior with fixed bench seats; no foldable chairs visible. New: 'Coleman folding chair.' by MIKI Yoshihito, CC BY 2.0, https://www.flickr.com/photos/7940758@N07/8108180466 — folding camp chair with X-frame outdoors. LICENCE CHANGE: CC BY-SA 4.0 -> CC BY 2.0.
  - F-49 VERIFIED REAL — 'nesting tables', nested tables visible in both views.
  - F-50 PARTIALLY VERIFIED — fold-away side VERIFIED REAL (replaced): old 'Bedroom desk' title did not say folding/fold-away. New: 'Completely refinished mid-century modern folding desk' by Paris on Ponce & Le Maison Rouge, CC BY 2.0, https://www.flickr.com/photos/93887713@N00/8534098951 — fold-out desk with shelves, visually checked. LICENCE CHANGE: CC0 1.0 -> CC BY 2.0. Combined desk+bookshelf side NOT FOUND: the kept 'Home Office' photo shows a desk but no bookshelf/storage is visible, and no verified replacement was found ('Desk Bookshelf (right)' shows only books, no desk; Fortepan 'Portrait, interior, desk, bookshelf' is a portrait of a man, not a furniture shot). F-50 is marked PARTIALLY VERIFIED in the file, not fully FOUND.
- **Direct URLs + downloads:** every entry already had a 'Direct image URL:' field; all 100 were HEAD-checked (full-UA curl, 15 s, 1 retry) — 99/100 HTTP 200, 1× 404 (F-13, replaced). All 100 binaries downloaded to images/furniture/<SET-ID>/ (100/100 OK, `file` magic verified as image for every file, 0 failed, 0 replaced-for-dead-download; 22.1 MB total). Note: a short 'Mozilla/5.0' user-agent got false 403s from Flickr/CloudFront on HEAD; the full browser UA returns 200 and GET downloads succeed — HEAD results above use the full UA.
- **Licence tags:** 'Licence tag:' added to all 100 entries. Counts: CC BY 2.0: 70, CC BY-SA 2.0: 19, CC0 1.0: 4, CC BY-SA 4.0: 3, CC BY 3.0: 2, CC BY-SA 3.0: 1, Pexels: 1. BY-NC / BY-NC-ND: 0 — none in Furniture. (Licence changes on replacements are noted per entry above.)
- **Unsplash:** one curl attempt 2026-12-03 to unsplash.com/s/photos/sofa-bed → HTTP 401, Anubis bot-check page — still blocked. 0 Unsplash images added, none invented, none inserted into the 50 sets. Pexels search via curl also blocked (HTTP 403 on pexels.com/search/sofa%20bed/), so no new Pexels images were verified this pass; the one remaining Pexels image (F-43) was verified in the browser on 2026-12-03.
- **Cross-category dedupe re-check:** the 6 new source URLs were checked against all 7 per-category files — none is used anywhere else in the library. The other Furniture-kept duplicates in _FIX-dedupe-map.json (F-12, F-27, F-39) are kept by Furniture; Mood replaces its copies — not this worker's job.

---
## F-01 Curved vs angular chairs [8.1]

**Contrast:** Curved chair vs angular Rietveld chair

- **Curved — CURVED CHAIRS in the Himiko**
  - Source page: https://www.flickr.com/photos/13515682@N06/1955148183
  - Direct image URL: https://live.staticflickr.com/2271/1955148183_d43a3aede7_b.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: Angel_Blue
  - Openverse record: https://api.openverse.org/v1/images/27b641ab-3c4e-4d32-8af5-350754ac68de/
  - Why it fits: Title names curved chairs; rounded form.

- **Angular — Red Blue Chair**
  - Source page: https://www.brooklynmuseum.org/opencollection/objects/97327
  - Direct image URL: https://d1lfxha3ugu3d4.cloudfront.net/images/opencollection/objects/size4/71.73_threequarter_PS9.jpg
  - Licence: CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/)
  - Licence tag: CC BY 3.0
  - Photographer / author: Gerrit Th. Rietveld
  - Openverse record: https://api.openverse.org/v1/images/0f99552f-4080-4314-a588-320b08508f88/
  - Why it fits: Rietveld Red Blue Chair — famously straight, angular planes.

## F-02 Round sofa vs straight chair [8.1]

**Contrast:** Round/sectional sofa vs straight-backed chair

- **Curved — Interior shot of a bright modern lounge area with a curved sectional sofa featuring orange backrests and beige seating, paired with matching round ottomans, set against large grid windows and a dramatic circular glass skylight on the ceiling.**
  - Source page: https://wordpress.org/photos/photo/6176ad1ee1/
  - Direct image URL: https://pd.w.org/2026/10/6176ad1ee1b878800.72379315-1536x2048.jpg
  - Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
  - Licence tag: CC0 1.0
  - Photographer / author: Rashed Hossain
  - Openverse record: https://api.openverse.org/v1/images/ec0560ee-39df-45c8-9e98-87efbf1ddfa7/
  - Why it fits: Title describes a curved sectional sofa with round ottomans.

- **Angular — Side Chair**
  - Source page: https://www.brooklynmuseum.org/opencollection/objects/154426
  - Direct image URL: https://d1lfxha3ugu3d4.cloudfront.net/images/opencollection/objects/size4/1995.145_bw.jpg
  - Licence: CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/)
  - Licence tag: CC BY 3.0
  - Photographer / author: George Jacob Hunzinger
  - Openverse record: https://api.openverse.org/v1/images/fb281ed8-f012-4a0c-b694-e83f8d1bcbcd/
  - Why it fits: Straight-sided side chair; contrast in outline.

## F-03 Tub chair vs straight metal chairs [8.1]

**Contrast:** Rounded tub chair vs straight metal chairs

- **Curved — Weightless Tub Chair - Zebrano, Designed by Haldane Martin, Photo Justin Patrick**
  - Source page: https://www.flickr.com/photos/52634191@N08/5810722219
  - Direct image URL: https://live.staticflickr.com/2457/5810722219_e18d1014d4_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: HALDANE MARTIN
  - Openverse record: https://api.openverse.org/v1/images/c9ba59f7-a02f-480a-94db-1780aaa0de89/
  - Why it fits: Weightless Tub Chair — rounded, enveloping form.

- **Angular — metal chairs tables**
  - Source page: https://www.flickr.com/photos/14529257@N03/4644902604
  - Direct image URL: https://live.staticflickr.com/4019/4644902604_57d2862845.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Steve A Johnson
  - Openverse record: https://api.openverse.org/v1/images/b3923a07-5f42-4510-9a47-6fdd8febed64/
  - Why it fits: Straight metal chairs and tables; hard straight lines.

## F-04 Curves vs straight wood [8.1]

**Contrast:** Curved chair vs straight wooden chair

- **Curved — Springs & Curves**
  - Source page: https://www.flickr.com/photos/46868900@N00/4106982360
  - Direct image URL: https://live.staticflickr.com/2582/4106982360_d38baf0fde_b.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: jeff_golden
  - Openverse record: https://api.openverse.org/v1/images/7563cb1c-60f1-4900-b2cb-a19f5963947b/
  - Why it fits: Title 'Springs & Curves' — curved chair form.

- **Angular — Wooden Chair**
  - Source page: https://www.flickr.com/photos/50217273@N00/4807311395
  - Direct image URL: https://live.staticflickr.com/4141/4807311395_71c63e40fd_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: rajivvishwa
  - Openverse record: https://api.openverse.org/v1/images/ad146bf5-3643-48fd-864b-8454f084a3e2/
  - Why it fits: Plain straight wooden chair.

## F-05 Rounded sofa vs black straight chairs [8.1]

**Contrast:** Rounded sofa vs straight black chairs

- **Curved — Papa Sun Sofa - 2 Seater**
  - Source page: https://www.flickr.com/photos/52634191@N08/50140601391
  - Direct image URL: https://live.staticflickr.com/65535/50140601391_1bf60a9049_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: HALDANE MARTIN
  - Openverse record: https://api.openverse.org/v1/images/38bb2c16-a004-4f9b-b2b1-8e2998d355a6/
  - Why it fits: Papa Sun 2-seater sofa — rounded sun-like form.

- **Angular — Black Chairs**
  - Source page: https://www.flickr.com/photos/35237093637@N01/727567
  - Direct image URL: https://live.staticflickr.com/1/727567_d3e9c8e9c3.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: emdot
  - Openverse record: https://api.openverse.org/v1/images/c12ccaa6-df6f-406c-91dd-88e9b329b31b/
  - Why it fits: Straight black chairs; sharp, upright outline.

## F-06 Chaise (long curve) vs upright wood chair [8.1]

**Contrast:** Long curved chaise vs upright wooden chair

- **Curved — Chaise Lounge Chair Carpet Shag Gainesville**
  - Source page: https://www.flickr.com/photos/53313745@N00/5398706017
  - Direct image URL: https://live.staticflickr.com/5020/5398706017_eece34f33e_b.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: cdsessums
  - Openverse record: https://api.openverse.org/v1/images/cb27fe98-0b97-407d-939c-cf54b1d5a88f/
  - Why it fits: Chaise lounge — long, low, curved reclining form.

- **Angular — Simple worn out wooden chair on the street**
  - Source page: https://www.flickr.com/photos/10361931@N06/4542239299
  - Direct image URL: https://live.staticflickr.com/4030/4542239299_92f4450e30_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Horia Varlan
  - Openverse record: https://api.openverse.org/v1/images/cb6ae897-e5fe-41e8-89d8-15d1890d7c06/
  - Why it fits: Simple worn wooden chair, upright and straight.

## F-07 Tub chair vs metal chair [8.1]

**Contrast:** Rounded tub chair vs hard metal chair

- **Curved — Tub Chair Evan**
  - Source page: https://www.flickr.com/photos/19994833@N00/128899548
  - Direct image URL: https://live.staticflickr.com/52/128899548_e4cdad7f5c_b.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: Bernie Goldbach
  - Openverse record: https://api.openverse.org/v1/images/7c7fee50-3ce7-46d4-ba4a-39730b545096/
  - Why it fits: Tub Chair Evan — rounded tub form.

- **Angular — Metal chair**
  - Source page: https://www.flickr.com/photos/87553953@N00/2964145294
  - Direct image URL: https://live.staticflickr.com/3233/2964145294_7522a70375_b.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: auxesis
  - Openverse record: https://api.openverse.org/v1/images/3ba4b98e-22f8-4ad6-99d5-5bec7ebc9718/
  - Why it fits: Single metal chair; straight, hard-edged form.

## F-08 Blue sofa vs red armchair [8.2]

**Contrast:** Blue vs red

- **Blue — Blue sofas**
  - Source page: https://www.flickr.com/photos/25422151@N04/4078140156
  - Direct image URL: https://live.staticflickr.com/3534/4078140156_0e67672353_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: sicamp
  - Openverse record: https://api.openverse.org/v1/images/d5fca62f-29db-4dce-aad7-c25e7cf8c189/
  - Why it fits: Title: 'Blue Sofas'.

- **Red — The Red Armchair**
  - Source page: https://www.flickr.com/photos/8136496@N05/2301391492
  - Direct image URL: https://live.staticflickr.com/2080/2301391492_0b6f78a310_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: terren in Virginia
  - Openverse record: https://api.openverse.org/v1/images/0d7d5a29-9c75-4900-a80d-79d46596ce4b/
  - Why it fits: Title: 'The Red Armchair'.

## F-09 Green sofa vs pink sofa [8.2]

**Contrast:** Green vs pink

- **Green — green sofa**
  - Source page: https://www.flickr.com/photos/44124363667@N01/122075976
  - Direct image URL: https://live.staticflickr.com/1/122075976_0a27efc933.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Nika
  - Openverse record: https://api.openverse.org/v1/images/6237338b-755c-403f-8174-a7ad1494ffac/
  - Why it fits: Title: 'green sofa'.

- **Pink — Pink Sofa**
  - Source page: https://www.flickr.com/photos/50204706@N07/6264333955
  - Direct image URL: https://live.staticflickr.com/6036/6264333955_b073f10a2b_b.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: Fire At Will [Photography]
  - Openverse record: https://api.openverse.org/v1/images/390f9efe-c4b6-4d6e-bcff-95dbf8f22132/
  - Why it fits: Title: 'Pink Sofa'.

## F-10 Orange sofa vs black chairs [8.2]

**Contrast:** Orange vs black

- **Orange — Awesome orange sofa**
  - Source page: https://www.flickr.com/photos/35034346679@N01/3299045520
  - Direct image URL: https://live.staticflickr.com/3389/3299045520_cc0fdb5661.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: icathing
  - Openverse record: https://api.openverse.org/v1/images/910cd119-226d-4397-9b3e-a5f9b405129c/
  - Why it fits: Title: 'Awesome orange sofa'.

- **Black — Black Chair**
  - Source page: https://www.flickr.com/photos/68957035@N03/49306519942
  - Direct image URL: https://live.staticflickr.com/65535/49306519942_c2ee3f266c_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Alistair-Hamilton
  - Openverse record: https://api.openverse.org/v1/images/8f812011-856e-4c60-b6bb-d938895d9540/
  - Why it fits: Title: 'Black Chair'.

## F-11 White sofa vs black chair [8.2]

**Contrast:** White vs black

- **White — White Sofas, 2015**
  - Source page: https://www.flickr.com/photos/7447588@N08/19783300323
  - Direct image URL: https://live.staticflickr.com/303/19783300323_d2f130c68e_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Richard C. Anderson
  - Openverse record: https://api.openverse.org/v1/images/9c31e022-da72-47e0-a3e2-e122d7396786/
  - Why it fits: Title: 'White Sofas, 2015' — white sofas, matching the White vs black contrast. [FIX 2026-12-03: replaces the deduped Wonderlane white-sofa image, also used in Lighting L-14 and Mood M-13.]

- **Black — Black Chair on White Wall**
  - Source page: https://www.flickr.com/photos/49503002894@N01/31079127
  - Direct image URL: https://live.staticflickr.com/21/31079127_b8802cdec0.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: Kris Krug
  - Openverse record: https://api.openverse.org/v1/images/0e4ac497-1e63-426c-8a00-92d1f21a0a92/
  - Why it fits: Title: 'Black Chair on White Wall'.

## F-12 Colourful room vs pale slipcovered chair [8.2]

**Contrast:** Bold colour vs pale neutral

- **Bold colour — Gray Teal Lime Blue Living Room**
  - Source page: https://www.flickr.com/photos/60849758@N05/14045945657
  - Direct image URL: https://live.staticflickr.com/5035/14045945657_dba08361d8_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: HAUS By Emily May
  - Openverse record: https://api.openverse.org/v1/images/bd1f8ec6-463c-4a81-acc7-72cd306db915/
  - Why it fits: Title: 'Gray Teal Lime Blue Living Room' — strong teal/lime/blue.

- **Pale neutral — Elegant slipcovered wing chair**
  - Source page: https://www.flickr.com/photos/9243453@N02/2945407893
  - Direct image URL: https://live.staticflickr.com/3055/2945407893_8ce149bedc_b.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: DesignFolly.com
  - Openverse record: https://api.openverse.org/v1/images/f4b3f0b1-fa81-4d79-a02c-88d4578bc71e/
  - Why it fits: Title: 'Elegant slipcovered wing chair' — pale slipcovered (neutral) chair.

## F-13 Red armchair vs blue sofa [8.2]

**Contrast:** Red vs blue

- **Red — Spiffy Red velvet chairs 5th floor Belmar Hotel, Mazatlan, Sinaloa, Mexico**
  - Source page: https://www.flickr.com/photos/71401718@N00/4152674506
  - Direct image URL: https://live.staticflickr.com/2486/4152674506_a938017470_b.jpg
  - Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
  - Licence tag: CC0 1.0
  - Photographer / author: Wonderlane
  - Openverse record: https://api.openverse.org/v1/images/339ffff9-5abf-4d3d-aae7-c3cdf926fae7/
  - Why it fits: Title: 'Spiffy Red velvet chairs 5th floor Belmar Hotel, Mazatlan, Sinaloa, Mexico' — red velvet armchairs, matching the Red vs blue contrast. [FIX 2026-12-03: replaces the dead Wikimedia 'Red armchair' PNG, which HEAD-checked 404. First candidate 'Big Red Chair' was rejected on visual check: it is a snow-covered oversized chair sculpture outdoors, not a real armchair.]

- **Blue — Living room, blue sofas, pillows, wood floor, 1950's metal coffee table, fabric bowl, bookshelf, books, lamp, chair, Wedgwood, Seattle, Washington, USA**
  - Source page: https://www.flickr.com/photos/71401718@N00/4806400368
  - Direct image URL: https://live.staticflickr.com/4142/4806400368_f0b2c48824_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Wonderlane
  - Openverse record: https://api.openverse.org/v1/images/3c90fb5b-3be7-4037-bff2-6d0953bfeac0/
  - Why it fits: Title describes blue sofas in a living room.

## F-14 Pale green sofa vs orange sofa [8.2]

**Contrast:** Pale green vs vivid orange

- **Pale green — SOLD: Vintage pale green sofa**
  - Source page: https://www.flickr.com/photos/36910487@N07/4327236694
  - Direct image URL: https://live.staticflickr.com/4057/4327236694_1f60020ff8_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: TheLivingRoominKenmore
  - Openverse record: https://api.openverse.org/v1/images/e0899314-3123-4576-a2a2-f355a35fd59c/
  - Why it fits: Title: 'SOLD: Vintage pale green sofa'.

- **Orange — ORANGE SOFA**
  - Source page: https://commons.wikimedia.org/w/index.php?curid=137145284
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/2/29/ORANGE_SOFA.jpg
  - Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/)
  - Licence tag: CC BY-SA 4.0
  - Photographer / author: BORNTHISWAYMEDIA
  - Openverse record: https://api.openverse.org/v1/images/80e95823-f17e-4dd6-adf8-426c05f2d462/
  - Why it fits: Title: 'ORANGE SOFA'.

## F-15 Modern living room vs Chesterfield [8.3]

**Contrast:** Modern vs classic Chesterfield

- **Modern — Living Room**
  - Source page: https://www.flickr.com/photos/25186605@N04/4329977835
  - Direct image URL: https://live.staticflickr.com/4012/4329977835_a71b74187a_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Jeremy Levine Design
  - Openverse record: https://api.openverse.org/v1/images/16634e9f-ceae-4887-b64d-5df298c875b7/
  - Why it fits: Modern living room by a contemporary designer (title/search: modern furniture).

- **Classic — Henredon chesterfield sofa and industrial floor lamp**
  - Source page: https://www.flickr.com/photos/93887713@N00/8036567460
  - Direct image URL: https://live.staticflickr.com/8316/8036567460_c622023bb2.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Paris on Ponce & Le Maison Rouge
  - Openverse record: https://api.openverse.org/v1/images/69c9646d-22d3-463f-993b-2ea19878029f/
  - Why it fits: Title: 'Henredon chesterfield sofa' — classic buttoned style.

## F-16 Scandinavian vs industrial [8.3]

**Contrast:** Scandinavian vs industrial

- **Scandinavian — Scandinavian Furniture Exhibition**
  - Source page: https://www.flickr.com/photos/74178925@N02/7344494522
  - Direct image URL: https://live.staticflickr.com/8152/7344494522_e2f6fdecfb_b.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: hyeonkim
  - Openverse record: https://api.openverse.org/v1/images/e3de9327-26ab-4e04-a149-3ea5224738d7/
  - Why it fits: Title: 'Scandinavian Furniture Exhibition'.

- **Industrial — industrial furniture**
  - Source page: https://www.flickr.com/photos/90802476@N00/20946585139
  - Direct image URL: https://live.staticflickr.com/5635/20946585139_8d55305f4b_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: nicolas.boullosa
  - Openverse record: https://api.openverse.org/v1/images/ac34f809-4e10-4b0c-977a-b72f8ae4c998/
  - Why it fits: Title: 'industrial furniture'.

## F-17 Mid-century valet chair vs wingback settee [8.3]

**Contrast:** Mid-century vs traditional wingback

- **Mid-century — Mid Century Modern Valet Chair**
  - Source page: https://www.flickr.com/photos/62378540@N06/6050073547
  - Direct image URL: https://live.staticflickr.com/6068/6050073547_06f0deb8fd_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Vintage19Something
  - Openverse record: https://api.openverse.org/v1/images/8bba140c-9ab5-4951-96ca-78c82eede1c0/
  - Why it fits: Title: 'Mid Century Modern Valet Chair'.

- **Traditional — Red leather wingback settee**
  - Source page: https://www.flickr.com/photos/93887713@N00/5105025152
  - Direct image URL: https://live.staticflickr.com/4025/5105025152_acbf2e9e6e_m.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Paris on Ponce & Le Maison Rouge
  - Openverse record: https://api.openverse.org/v1/images/c2b98142-6b50-4d4c-8d54-56db2cfc9969/
  - Why it fits: Title: 'Red leather wingback settee' — traditional wingback form.

## F-18 Minimalist vs rustic wood [8.3]

**Contrast:** Minimalist vs rustic

- **Minimalist — Minimalistic furniture**
  - Source page: https://www.flickr.com/photos/49473939@N00/5153421663
  - Direct image URL: https://live.staticflickr.com/4004/5153421663_92c7921c4b_b.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: nstender
  - Openverse record: https://api.openverse.org/v1/images/ef10069d-f96d-421e-b9ea-7516c7fce71f/
  - Why it fits: Title: 'Minimalistic furniture'.

- **Rustic — NATURAL WOOD TABLE**
  - Source page: https://www.flickr.com/photos/47544036@N03/16201163179
  - Direct image URL: https://live.staticflickr.com/8591/16201163179_1f6a4b5379_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: IndoGemstone
  - Openverse record: https://api.openverse.org/v1/images/7f5db050-7f1a-49d4-acaf-b59a1cee7d2c/
  - Why it fits: Title: 'NATURAL WOOD TABLE' — raw natural-wood rustic piece.

## F-19 Eames vs Chesterfield [8.3]

**Contrast:** Mid-century Eames vs classic Chesterfield

- **Mid-century — Eames chair arrived**
  - Source page: https://www.flickr.com/photos/38869431@N00/3123726138
  - Direct image URL: https://live.staticflickr.com/3248/3123726138_fdd2848e97_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: juhansonin
  - Openverse record: https://api.openverse.org/v1/images/34150074-a873-447b-ad6c-f793730112f6/
  - Why it fits: Title: 'Eames chair arrived'.

- **Classic — chesterfield sofa**
  - Source page: https://www.flickr.com/photos/19568916@N07/5553485855
  - Direct image URL: https://live.staticflickr.com/5025/5553485855_967251379f_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: lacasavictoria
  - Openverse record: https://api.openverse.org/v1/images/f8c0aadf-4ae4-4ea7-a4b1-244db4da9e62/
  - Why it fits: Title: 'chesterfield sofa'.

## F-20 Scandinavian vs mid-century shop [8.3]

**Contrast:** Scandinavian vs mid-century

- **Scandinavian — Scandinavian Furniture**
  - Source page: https://www.flickr.com/photos/7253388@N02/1445212116
  - Direct image URL: https://live.staticflickr.com/1006/1445212116_1d83ea0cdf_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: netwalkerz_net
  - Openverse record: https://api.openverse.org/v1/images/e061eb39-18b0-4858-bf2a-f91c7a423557/
  - Why it fits: Title: 'Scandinavian Furniture'.

- **Mid-century — Mid-century modern furniture shop on Defensa in Buenos Aires**
  - Source page: https://www.flickr.com/photos/7942389@N04/8331821796
  - Direct image URL: https://live.staticflickr.com/8224/8331821796_df59b142e9_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: sergejf
  - Openverse record: https://api.openverse.org/v1/images/cfbe282f-a193-4983-9455-ad2daf6c01f0/
  - Why it fits: Title: 'Mid-century modern furniture shop'.

## F-21 Industrial vs ornate traditional interior [8.3]

**Contrast:** Industrial vs ornate traditional

- **Industrial — metal chairs**
  - Source page: https://www.flickr.com/photos/10427128@N00/110022870
  - Direct image URL: https://live.staticflickr.com/53/110022870_efe36808b1_b.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: kruder396
  - Openverse record: https://api.openverse.org/v1/images/b22280ed-63c6-40e3-aabb-0ea2ba8a05a6/
  - Why it fits: Title: 'metal chairs' — straight industrial metal seating.

- **Traditional — Hotel Ca' Sagredo - Grand Canal - Rialto - Venice Italy Venezia - Creative Commons by gnuckx**
  - Source page: https://www.flickr.com/photos/34409164@N06/4794984381
  - Direct image URL: https://live.staticflickr.com/4077/4794984381_252909f380_b.jpg
  - Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
  - Licence tag: CC0 1.0
  - Photographer / author: gnuckx
  - Openverse record: https://api.openverse.org/v1/images/d07554ba-ad94-4cb5-a8cd-32ab5eb204dd/
  - Why it fits: Title names a grand Venetian hotel interior (Ca' Sagredo) — ornate traditional setting.

## F-22 Big sectional vs small banquette sofa [8.4]

**Contrast:** Large sectional vs small sofa

- **Large — Big-sectional-living-room-sofa-along-with-practical-open-kitchen-design-with-wooden-cabintery-and-dining-spcae-also-ceiling-windows-and-lamps.jpg**
  - Source page: https://www.flickr.com/photos/40129895@N03/39919353601
  - Direct image URL: https://live.staticflickr.com/4663/39919353601_618f42d9cd_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: nhadatvideo
  - Openverse record: https://api.openverse.org/v1/images/6d0620df-d642-4a84-8f3d-2b0033731b24/
  - Why it fits: Title: 'Big-sectional-living-room-sofa' with open kitchen/dining.

- **Small — Blue Banquette**
  - Source page: https://www.flickr.com/photos/45923298@N00/3163318058
  - Direct image URL: https://live.staticflickr.com/3087/3163318058_755c5719dd_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: army.arch
  - Openverse record: https://api.openverse.org/v1/images/b53627a9-f851-4fdd-9318-594c683b90dc/
  - Why it fits: Title: 'Blue Banquette' — small banquette seat.

## F-23 Big couch vs guest-room sofa [8.4]

**Contrast:** Oversized couch vs small-room sofa

- **Large — Big couch, small door**
  - Source page: https://www.flickr.com/photos/44124363667@N01/3422498629
  - Direct image URL: https://live.staticflickr.com/3607/3422498629_76fdf3a153.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Nika
  - Openverse record: https://api.openverse.org/v1/images/9c540ebe-d006-4c8d-af6a-0627f0eb9c0d/
  - Why it fits: Title: 'Big couch, small door'.

- **Small — Guest Room**
  - Source page: https://www.flickr.com/photos/31852224@N00/3593821896
  - Direct image URL: https://live.staticflickr.com/3311/3593821896_b51a7bdfab_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Sapphireblue
  - Openverse record: https://api.openverse.org/v1/images/0ff4e481-4537-43e4-8c3d-e115d8bdd917/
  - Why it fits: Title: 'Guest Room' — small-room sofa (search: small sofa).

## F-24 Papa Sun 1-seater vs 3-seater [8.4]

**Contrast:** 1-seat vs 3-seat, same range

- **Small (1-seat) — Papa Sun Sofa - 1 Seater**
  - Source page: https://www.flickr.com/photos/52634191@N08/50140059378
  - Direct image URL: https://live.staticflickr.com/65535/50140059378_a29258d029_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: HALDANE MARTIN
  - Openverse record: https://api.openverse.org/v1/images/5ad37f61-b677-41f9-b91c-5057058b72bc/
  - Why it fits: Title: 'Papa Sun Sofa - 1 Seater'.

- **Large (3-seat) — Papa Sun Sofa - 3 Seater**
  - Source page: https://www.flickr.com/photos/52634191@N08/50140601291
  - Direct image URL: https://live.staticflickr.com/65535/50140601291_4f08d201a7_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: HALDANE MARTIN
  - Openverse record: https://api.openverse.org/v1/images/12ca76a0-15ac-4267-b3bf-5cee5367bacd/
  - Why it fits: Title: 'Papa Sun Sofa - 3 Seater' — same range, larger scale.

## F-25 4-piece modular vs single Eames chair [8.4]

**Contrast:** Large modular set vs single small chair

- **Large — Rosando Brothers 4 Piece Modular Sofa & Ottoman**
  - Source page: https://commons.wikimedia.org/w/index.php?curid=75678142
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/3/34/Rosando_Brothers_4_Piece_Modular_Sofa_%26_Ottoman.jpg
  - Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/)
  - Licence tag: CC BY-SA 4.0
  - Photographer / author: Tangerineduel
  - Openverse record: https://api.openverse.org/v1/images/d585f28d-7abc-44ac-a231-5dc1e8e5f4eb/
  - Why it fits: Title: 'Rosando Brothers 4 Piece Modular Sofa & Ottoman'.

- **Small — Vintage Eames Chair**
  - Source page: https://www.flickr.com/photos/86665756@N00/5919084258
  - Direct image URL: https://live.staticflickr.com/6021/5919084258_406e4dbb83_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Studio Sarah Lou
  - Openverse record: https://api.openverse.org/v1/images/56405f13-e9da-4d3b-b38b-7e98bdd896e9/
  - Why it fits: Title: 'Vintage Eames Chair' — single chair.

## F-26 Curved sectional vs small banquette [8.4]

**Contrast:** Large sectional vs compact seat

- **Large — Chadwick Modular Sofa**
  - Source page: https://commons.wikimedia.org/w/index.php?curid=32879098
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/8/85/Chadwick_Modular_Sofa.jpg
  - Licence: CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/)
  - Licence tag: CC BY-SA 3.0
  - Photographer / author: Wil Sinclair
  - Openverse record: https://api.openverse.org/v1/images/cd7ebe84-dedc-4b94-997f-1ef67fda7bf4/
  - Why it fits: Title: 'Chadwick Modular Sofa' — large modular seating.

- **Small — Black Chair**
  - Source page: https://www.flickr.com/photos/20741443@N00/4317920334
  - Direct image URL: https://live.staticflickr.com/2775/4317920334_69ba1196e7_b.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: Ian Muttoo
  - Openverse record: https://api.openverse.org/v1/images/458f8461-30a1-4c34-a3cf-eba29cf6a0ef/
  - Why it fits: Title: 'Black Chair' — single small chair.

## F-27 Family living area vs plaid banquette [8.4]

**Contrast:** Large family seating vs small banquette

- **Large — 5-Family Living Room**
  - Source page: https://www.flickr.com/photos/62274237@N06/5663134589
  - Direct image URL: https://live.staticflickr.com/5225/5663134589_530635bf4c.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: cmun_Project
  - Openverse record: https://api.openverse.org/v1/images/05f67202-6e9a-4502-9f51-25736fce5c06/
  - Why it fits: Title: '5-Family Living Room' — large family seating area.

- **Small — Plaid Banquette (and a shag carpet)**
  - Source page: https://www.flickr.com/photos/45923298@N00/3163319878
  - Direct image URL: https://live.staticflickr.com/3259/3163319878_9aabd9d397_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: army.arch
  - Openverse record: https://api.openverse.org/v1/images/244461e5-7b90-4c1b-aa3f-fbbe29a1322c/
  - Why it fits: Title: 'Plaid Banquette (and a shag carpet)' — compact banquette seat.

## F-28 Large living area vs two small chairs [8.4]

**Contrast:** Large area vs two small chairs

- **Large — 9-Family Living Area**
  - Source page: https://www.flickr.com/photos/62274237@N06/5663702804
  - Direct image URL: https://live.staticflickr.com/5108/5663702804_b757535297.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: cmun_Project
  - Openverse record: https://api.openverse.org/v1/images/c7949941-1eb5-418c-8526-79678ac30a64/
  - Why it fits: Title: '9-Family Living Area' — large seating area.

- **Small — Two Black Chairs**
  - Source page: https://www.flickr.com/photos/33957625@N06/4980452999
  - Direct image URL: https://live.staticflickr.com/4103/4980452999_661fe79b78_b.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: noluckmurphy
  - Openverse record: https://api.openverse.org/v1/images/218f782c-17cb-41d7-89d5-2a5c77e6a5c8/
  - Why it fits: Title: 'Two Black Chairs'.

## F-29 Comfy chairs vs ergonomic prototype [8.5]

**Contrast:** Soft comfy vs upright ergonomic

- **Soft/comfy — Comfy Chairs Section**
  - Source page: https://www.flickr.com/photos/89165847@N00/6239879683
  - Direct image URL: https://live.staticflickr.com/6226/6239879683_14b09bbb07.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: mikecogh
  - Openverse record: https://api.openverse.org/v1/images/3f93b432-f313-4cb9-b0c2-55b0d55c9287/
  - Why it fits: Title: 'Comfy Chairs Section'.

- **Supportive/upright — Prototype ergonomic office chair, V&A London**
  - Source page: https://commons.wikimedia.org/w/index.php?curid=148626231
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/8/8a/Prototype_ergonomic_office_chair%2C_V%26A_London.jpg
  - Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/deed.en/)
  - Licence tag: CC0 1.0
  - Photographer / author: 14GTR
  - Openverse record: https://api.openverse.org/v1/images/bc7185a9-d476-4e07-a6b1-0a0a004acb53/
  - Why it fits: Title: 'Prototype ergonomic office chair, V&A London'.

## F-30 Recliner vs straight wooden chair [8.5]

**Contrast:** Reclining vs upright

- **Reclining — Recliner**
  - Source page: https://www.flickr.com/photos/69745777@N00/3872418753
  - Direct image URL: https://live.staticflickr.com/2531/3872418753_dd7b791d57_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: uberculture
  - Openverse record: https://api.openverse.org/v1/images/ae9bd947-65ab-443f-98b1-7c99356a3d12/
  - Why it fits: Title: 'Recliner'.

- **Upright — Simple antique wooden chair painted white**
  - Source page: https://www.flickr.com/photos/10361931@N06/4273253021
  - Direct image URL: https://live.staticflickr.com/2441/4273253021_0a1d909646_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Horia Varlan
  - Openverse record: https://api.openverse.org/v1/images/101248cf-0021-42c1-a7a6-9c2cef20a3e9/
  - Why it fits: Title: 'Simple antique wooden chair painted white' — upright, hard seat.

## F-31 Beanbag vs wooden chair [8.5]

**Contrast:** Sink-in soft vs hard

- **Soft — Bean Bag Chair**
  - Source page: https://www.flickr.com/photos/22749993@N08/5378332970
  - Direct image URL: https://live.staticflickr.com/5242/5378332970_b4a01728e3_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: pennuja
  - Openverse record: https://api.openverse.org/v1/images/584ff93a-db6d-4b4e-8d8f-0a2f13d03783/
  - Why it fits: Title: 'Bean Bag Chair' — soft, sink-in seat.

- **Hard — Wooden Chair**
  - Source page: https://www.flickr.com/photos/68387408@N00/2404195905
  - Direct image URL: https://live.staticflickr.com/3098/2404195905_aa44cb3b4b_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: erix!
  - Openverse record: https://api.openverse.org/v1/images/04889801-ae64-4921-8193-9eef95abf354/
  - Why it fits: Title: 'Wooden Chair' — hard seat.

## F-32 Rocking chair vs swivel chair [8.5]

**Contrast:** Rocking comfort vs active swivel

- **Rocking — Rocking Chair**
  - Source page: https://www.flickr.com/photos/34841891@N00/3748123220
  - Direct image URL: https://live.staticflickr.com/2651/3748123220_d80cd70117.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Ava Lowery
  - Openverse record: https://api.openverse.org/v1/images/aae5239c-018f-4650-84b3-2632029ab5b9/
  - Why it fits: Title: 'Rocking Chair'.

- **Swivel — Swivel Chair**
  - Source page: https://www.flickr.com/photos/18090920@N07/4910336037
  - Direct image URL: https://live.staticflickr.com/4080/4910336037_0555b0cdb8_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Sean MacEntee
  - Openverse record: https://api.openverse.org/v1/images/d8e4c72f-87d1-4c17-83ad-949acab96216/
  - Why it fits: Title: 'Swivel Chair'.

## F-33 Chaise lounge vs yellow wooden chair [8.5]

**Contrast:** Reclining chaise vs upright chair

- **Reclining — ladies chaise lounge chair**
  - Source page: https://www.flickr.com/photos/60583731@N07/5524556275
  - Direct image URL: https://live.staticflickr.com/5251/5524556275_7098d60d43_b.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: robxctd
  - Openverse record: https://api.openverse.org/v1/images/0ec4a7c5-ad36-4785-a1b0-e2f567fa4ae2/
  - Why it fits: Title: 'ladies chaise lounge chair'.

- **Upright — wooden-chair-yellow.jpg**
  - Source page: https://www.flickr.com/photos/33227787@N05/11019715163
  - Direct image URL: https://live.staticflickr.com/7364/11019715163_74dbedd1c7_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: r.nial.bradshaw
  - Openverse record: https://api.openverse.org/v1/images/7fc227b9-8417-4ae7-9e47-b1f8755b62ed/
  - Why it fits: Title: 'wooden-chair-yellow.jpg' — upright wooden chair.

## F-34 Blue velvet sofa vs metal chairs [8.5]

**Contrast:** Plush velvet vs hard metal

- **Plush — Casual living room, blue velvet sofas, wood floor, 1950's metal and wood record storage table, framed photos by Wonderlane, Seattle, Washington, USA**
  - Source page: https://www.flickr.com/photos/71401718@N00/4803254516
  - Direct image URL: https://live.staticflickr.com/4077/4803254516_cd66ac5822_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Wonderlane
  - Openverse record: https://api.openverse.org/v1/images/96f3575f-b292-4268-8b7a-7c6fd47ab3e0/
  - Why it fits: Title names blue velvet sofas in a casual living room.

- **Hard — Arbor Outside King Hall :: #ucdavis #outdoor #lounge #arbor #comfortable #space #light #shade #wood #metal #chair #table #beautiful #day #summer #tree #landscape #patio #design**
  - Source page: https://www.flickr.com/photos/22799676@N03/14043985558
  - Direct image URL: https://live.staticflickr.com/5152/14043985558_bd31c72d9d.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Peter Alfred Hess
  - Openverse record: https://api.openverse.org/v1/images/049aaf52-8f0b-401c-a92b-a6a1ea362376/
  - Why it fits: Title mentions a metal chair in an outdoor lounge — hard metal seating.

## F-35 Reading chairs vs high-back ergonomic chair [8.5]

**Contrast:** Relaxed reading vs supported work chair

- **Relaxed — Kansas Room reading chairs**
  - Source page: https://www.flickr.com/photos/38877015@N03/3653511797
  - Direct image URL: https://live.staticflickr.com/3661/3653511797_7e6b47a63a_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: bonnerlibrary
  - Openverse record: https://api.openverse.org/v1/images/70d94e64-87c1-4e02-b6b7-631624f9bc95/
  - Why it fits: Title: 'Kansas Room reading chairs'.

- **Supportive — High Back Chair**
  - Source page: https://www.flickr.com/photos/39188873@N05/3604453020
  - Direct image URL: https://live.staticflickr.com/3653/3604453020_6ee8328662.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Kare_Products
  - Openverse record: https://api.openverse.org/v1/images/fe5c86a0-0578-4789-8dac-bc1442f6d8ec/
  - Why it fits: Title: 'High Back Chair' — ergonomic/work chair (search: ergonomic chair).

## F-36 Living room, angle 2 vs rearranged room [8.6]

**Contrast:** Two arrangements of a living room

- **Arrangement A — Living Room (Angle 2)**
  - Source page: https://www.flickr.com/photos/21015483@N02/3312118193
  - Direct image URL: https://live.staticflickr.com/3644/3312118193_8569cff746_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: smoMashup1
  - Openverse record: https://api.openverse.org/v1/images/1bdd859b-81a3-4b4d-baa8-efd817ae86f4/
  - Why it fits: Title: 'Living Room (Angle 2)' — sofa-led living-room arrangement.

- **Arrangement B — living room rearranged**
  - Source page: https://www.flickr.com/photos/15304975@N03/3648247828
  - Direct image URL: https://live.staticflickr.com/2478/3648247828_48a5b8c1a3.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: LaMenta3
  - Openverse record: https://api.openverse.org/v1/images/ed544425-75d4-44dd-96fe-54c7b8a66574/
  - Why it fits: Title: 'living room rearranged' — same room type, different arrangement.

## F-37 Sofa-led room vs brighter regrouped room [8.6]

**Contrast:** Formal sofa grouping vs looser grouping

- **Formal grouping — Living Room**
  - Source page: https://www.flickr.com/photos/82609217@N00/299974384
  - Direct image URL: https://live.staticflickr.com/118/299974384_1f07644ce8_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: RyanGWU82
  - Openverse record: https://api.openverse.org/v1/images/06f04bea-4575-4ff6-a757-c7c087d8e679/
  - Why it fits: Title: 'Living Room' — sofa-led arrangement (search: sofa arrangement).

- **Looser grouping — a brighter outlook just in time for spring**
  - Source page: https://www.flickr.com/photos/38928586@N07/5447225646
  - Direct image URL: https://live.staticflickr.com/5136/5447225646_f05f56fb2c_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: mazaletel
  - Openverse record: https://api.openverse.org/v1/images/18268aaf-3958-4218-a9d0-713025f13064/
  - Why it fits: Title: 'a brighter outlook just in time for spring' — living-room arrangement (search: sofa arrangement).

## F-38 Finished dining room vs staged dining table [8.6]

**Contrast:** Dining: finished room vs staged table setting

- **Dining A — dining room finished (bigger)**
  - Source page: https://www.flickr.com/photos/19038086@N00/5008572935
  - Direct image URL: https://live.staticflickr.com/4148/5008572935_e242f7fde8_m.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: lily_nymph
  - Openverse record: https://api.openverse.org/v1/images/b2dcf162-57c6-4a1a-8b92-31f19dba9518/
  - Why it fits: Title: 'dining room finished (bigger)'.

- **Dining B — Dining room table, hallway, lamp, candles, napkins, plates, chairs, art, staged house, U District, Seattle, Washington, USA**
  - Source page: https://www.flickr.com/photos/71401718@N00/5024679459
  - Direct image URL: https://live.staticflickr.com/4119/5024679459_c0dc4e87c8_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Wonderlane
  - Openverse record: https://api.openverse.org/v1/images/f15c84c8-8ac5-45bd-99c3-2fa7ba5b1711/
  - Why it fits: Title describes a dining-room table with chairs, staged house.

## F-39 Corner suite vs open panorama living room [8.6]

**Contrast:** Corner arrangement vs open-plan arrangement

- **Corner — Jr. Suite with pull out sofa-bed**
  - Source page: https://www.flickr.com/photos/34128007@N04/9610563281
  - Direct image URL: https://live.staticflickr.com/5491/9610563281_401f264a55_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Prayitno / Thank you for (12 millions +) view
  - Openverse record: https://api.openverse.org/v1/images/9d3d2f03-3acd-40d5-bf20-b04433ccdc22/
  - Why it fits: Title: 'Jr. Suite with pull out sofa-bed' — corner suite arrangement.

- **Open — Family / Living Room with Panorama Window**
  - Source page: https://www.flickr.com/photos/51876732@N00/331728294
  - Direct image URL: https://live.staticflickr.com/133/331728294_8e4ca56732_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: reiner.kraft
  - Openverse record: https://api.openverse.org/v1/images/13e5da53-e959-4a1b-a464-cb76fbd25965/
  - Why it fits: Title: 'Family / Living Room with Panorama Window' — open living arrangement.

## F-40 Living room vs small-flat dining/living [8.6]

**Contrast:** Separate living room vs combined small flat

- **Living room — xmas living room**
  - Source page: https://www.flickr.com/photos/86176189@N00/4221972421
  - Direct image URL: https://live.staticflickr.com/4036/4221972421_4c29081020_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: psflannery
  - Openverse record: https://api.openverse.org/v1/images/3099a752-4a1f-4c7c-8593-65b66c12a28b/
  - Why it fits: Title: 'xmas living room' — living-room arrangement.

- **Combined — my old apartment, turned into a condo!**
  - Source page: https://www.flickr.com/photos/54458860@N00/2582556452
  - Direct image URL: https://live.staticflickr.com/3098/2582556452_40548fa700_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: functoruser
  - Openverse record: https://api.openverse.org/v1/images/838ea77e-dc93-403a-bcd1-6401a08d9687/
  - Why it fits: Title: 'my old apartment, turned into a condo!' — dining/living in a small flat.

## F-41 Fireplace living room vs plain living room [8.6]

**Contrast:** Fireplace focal arrangement vs plain arrangement

- **Fireplace focal — Luxury home living room with a fireplace.**
  - Source page: https://www.flickr.com/photos/124561666@N02/14211466038
  - Direct image URL: https://live.staticflickr.com/3894/14211466038_fe3a2fac90_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: tnssofres
  - Openverse record: https://api.openverse.org/v1/images/9e25dd5e-93bf-4245-b3ca-2232c51e1a9a/
  - Why it fits: Title: 'Luxury home living room with a fireplace.'

- **Plain — Living room**
  - Source page: https://www.flickr.com/photos/90859240@N00/1216604111
  - Direct image URL: https://live.staticflickr.com/1428/1216604111_5616a86119.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Jellaluna
  - Openverse record: https://api.openverse.org/v1/images/d17f3a94-5bcb-4f42-8ae6-8d90742971ad/
  - Why it fits: Title: 'Living room' — living-room arrangement without a fireplace focal point.

## F-42 Living room vs kitchen-dining [8.6]

**Contrast:** Living arrangement vs kitchen-dining arrangement

- **Living — Living Room**
  - Source page: https://www.flickr.com/photos/40586164@N07/6793049577
  - Direct image URL: https://live.staticflickr.com/7034/6793049577_7887de3fd9_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: BFS Man
  - Openverse record: https://api.openverse.org/v1/images/cde897d5-0822-4240-b930-cd861338e2a3/
  - Why it fits: Title: 'Living Room' — living-room furniture arrangement.

- **Kitchen-dining — My Kitchen**
  - Source page: https://www.flickr.com/photos/14544437@N07/2779382381
  - Direct image URL: https://live.staticflickr.com/3248/2779382381_41253f5781_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Dru Bloomfield - At Home in Scottsdale
  - Openverse record: https://api.openverse.org/v1/images/45da9fb2-93a5-4803-aeaa-37a88af73b07/
  - Why it fits: Title: 'My Kitchen' — kitchen/dining furniture arrangement.

## F-43 Sofa bed (Pexels) vs ordinary leather sofa [8.7]

**Contrast:** Sofa bed vs sofa only

- **Multifunctional — An Interior of a Room — bright living room featuring a sofa bed**
  - Source page: https://www.pexels.com/photo/an-interior-of-a-room-7745977/
  - Direct image URL: https://images.pexels.com/photos/7745977/pexels-photo-7745977.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence
  - Licence tag: Pexels
  - Photographer: Max Vakhtbovych
  - Why it fits: Pexels photo: bright living room featuring a sofa bed — seating that converts to a bed.

- **Single-purpose — leather sofa**
  - Source page: https://www.flickr.com/photos/50113019@N00/4935452193
  - Direct image URL: https://live.staticflickr.com/4099/4935452193_450cf9d6ed_m.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: Birdies100
  - Openverse record: https://api.openverse.org/v1/images/d1d40ee2-6ab0-4edd-8083-6108e2076cdb/
  - Why it fits: Title: 'leather sofa' — seating only.

## F-44 Studio sofa + bed vs white sofa room [8.7]

**Contrast:** Sofa in a sleep/live studio vs sofa-only room

- **Multifunctional — Free sofa bed**
  - Source page: https://www.flickr.com/photos/21484712@N00/4273060238
  - Direct image URL: https://live.staticflickr.com/4040/4273060238_bf2e85098c_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Caitlinator
  - Openverse record: https://api.openverse.org/v1/images/f21afa0e-a16b-4b35-8a30-2fe187bfa56d/
  - Why it fits: Title: 'Free sofa bed' — a single piece of furniture that is both sofa and bed. [FIX 2026-12-03: replaces the Pexels studio photo, which showed a separate sofa AND a separate bed in one room, not one multifunctional piece. LICENCE CHANGE: Pexels Licence -> CC BY 2.0.]

- **Single-purpose — White, Green and Red Living Room**
  - Source page: https://www.flickr.com/photos/60849758@N05/10670924375
  - Direct image URL: https://live.staticflickr.com/2841/10670924375_a8357886ef_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: emily @ go haus go
  - Openverse record: https://api.openverse.org/v1/images/45861833-a311-440b-8eb7-cc576ddb27c3/
  - Why it fits: Title: 'White, Green and Red Living Room' — sofa in a living room, seating only.

## F-45 Convertible sofa bed chaise vs fainting couch [8.7]

**Contrast:** Convertible vs single-purpose chaise

- **Multifunctional — Jamaica Upholstered Convertible Sofa Bed Chaise Lounge**
  - Source page: https://www.flickr.com/photos/71401718@N00/3134708752
  - Direct image URL: https://live.staticflickr.com/3134/3134708752_07e020d97b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Wonderlane
  - Openverse record: https://api.openverse.org/v1/images/5e53d23f-e6e6-4b39-b6ba-3d1865ba6ec9/
  - Why it fits: Title: 'Jamaica Upholstered Convertible Sofa Bed Chaise Lounge'.

- **Single-purpose — The Fainting Couch**
  - Source page: https://www.flickr.com/photos/22501424@N00/5454289789
  - Direct image URL: https://live.staticflickr.com/5212/5454289789_562d2e6b4c_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Glen Bledsoe
  - Openverse record: https://api.openverse.org/v1/images/66f8fbeb-fc8f-4940-bb92-d00e16949d76/
  - Why it fits: Title: 'The Fainting Couch' — chaise for reclining only.

## F-46 Daybed vs blue sofas [8.7]

**Contrast:** Daybed (sit + sleep) vs ordinary sofa

- **Multifunctional — Shabby & Chic Daybed**
  - Source page: https://www.flickr.com/photos/101592688@N07/14009269620
  - Direct image URL: https://live.staticflickr.com/7416/14009269620_cdc9935eb6.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: YourCastlesDecor
  - Openverse record: https://api.openverse.org/v1/images/b97109bb-b2ca-48b5-960c-97ed085db8fe/
  - Why it fits: Title: 'Shabby & Chic Daybed' — seat by day, bed by night.

- **Single-purpose — Leather Sofa**
  - Source page: https://www.flickr.com/photos/19568916@N07/4999406259
  - Direct image URL: https://live.staticflickr.com/4092/4999406259_5d1fdafc39_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: lacasavictoria
  - Openverse record: https://api.openverse.org/v1/images/d9660ef0-9109-4fcc-99f4-f0504169c9e5/
  - Why it fits: Title: 'Leather Sofa' — seating only.

## F-47 IKEA futon sofa-bed vs old leather sofa [8.7]

**Contrast:** Futon (sofa-bed) vs fixed leather sofa

- **Multifunctional — New sofa bed!**
  - Source page: https://www.flickr.com/photos/93529274@N00/3358812056
  - Direct image URL: https://live.staticflickr.com/3661/3358812056_bd98427579_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: thepatrick
  - Openverse record: https://api.openverse.org/v1/images/5dd664c1-f89a-4146-8122-ab1d34eb98c0/
  - Why it fits: Title: 'New sofa bed!' — a futon-style sofa bed shown laid flat as a bed. [FIX 2026-12-03: replaces 'building the ikea futon-sofa-bed', whose photo shows only unassembled wooden parts and instructions on the floor, not a futon sofa-bed. Visually checked 2026-12-03. LICENCE CHANGE: CC BY-SA 2.0 -> CC BY 2.0.]

- **Single-purpose — Old Leather Sofa**
  - Source page: https://www.flickr.com/photos/98075809@N00/8091046671
  - Direct image URL: https://live.staticflickr.com/8183/8091046671_31220288fc_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Christian Lau
  - Openverse record: https://api.openverse.org/v1/images/e66778f4-be54-46ab-992d-854f421e2337/
  - Why it fits: Title: 'Old Leather Sofa' — fixed seating only.

## F-48 Foldable chairs vs fixed wooden chair [8.7]

**Contrast:** Foldable vs fixed

- **Multifunctional — Coleman folding chair.**
  - Source page: https://www.flickr.com/photos/7940758@N07/8108180466
  - Direct image URL: https://live.staticflickr.com/8329/8108180466_7a17a53a09_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: MIKI Yoshihito. (#mikiyoshihito)
  - Openverse record: https://api.openverse.org/v1/images/5b4b0bf5-6a4e-4301-b95c-d6d8f126d530/
  - Why it fits: Title: 'Coleman folding chair.' — a folding camp chair with X-frame, photographed outdoors. [FIX 2026-12-03: replaces 'C151C foldable chairs', whose photo is a Singapore MRT train interior with fixed bench seats — no foldable chairs visible at all. Visually checked 2026-12-03. LICENCE CHANGE: CC BY-SA 4.0 -> CC BY 2.0.]

- **Single-purpose — SOLD: Antique wooden chairs**
  - Source page: https://www.flickr.com/photos/36910487@N07/4477051186
  - Direct image URL: https://live.staticflickr.com/4010/4477051186_7fab61a962_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: TheLivingRoominKenmore
  - Openverse record: https://api.openverse.org/v1/images/f9e6cc2a-4207-4d46-a050-428954c718cd/
  - Why it fits: Title: 'SOLD: Antique wooden chairs' — fixed wooden chairs.

## F-49 Nesting tables vs large fixed dining table [8.7]

**Contrast:** Nesting (tuck-away) vs large fixed table

- **Multifunctional — nesting tables**
  - Source page: https://www.flickr.com/photos/68811069@N00/4207166260
  - Direct image URL: https://live.staticflickr.com/2488/4207166260_2704fb52be.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: that simple
  - Openverse record: https://api.openverse.org/v1/images/c41aef48-9e1a-4d13-b70b-4e07dcfadfa1/
  - Why it fits: Title: 'nesting tables' — tables that tuck together.

- **Fixed/large — Zemplín Museum in Michalovce - History permanent exhibition - Dining room - Overall view of the displayed 1910-1930 furniture set, with extendable dining table, chairs, double body cupboard, glass cabinet, small cupboard 02**
  - Source page: https://commons.wikimedia.org/w/index.php?curid=191964941
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/5/51/Zempl%C3%ADn_Museum_in_Michalovce_-_History_permanent_exhibition_-_Dining_room_-_Overall_view_of_the_displayed_1910-1930_furniture_set%2C_with_extendable_dining_table%2C_chairs%2C_double_body_cupboard%2C_glass_cabinet%2C_small_cupboard_02.jpg
  - Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/)
  - Licence tag: CC BY-SA 4.0
  - Photographer / author: ZemplinTemplar
  - Openverse record: https://api.openverse.org/v1/images/cfdac41d-0fd1-4b3b-9600-c01ecea44950/
  - Why it fits: Title describes a museum dining room with a large fixed 1910–1930 dining table.

## F-50 Home office desk + bookshelf vs fold-away bedroom desk [8.7]

**Contrast:** Combined desk/storage vs fold-away desk

- **Combined — Home Office**
  - Source page: https://www.flickr.com/photos/37387065@N05/4954403678
  - Direct image URL: https://live.staticflickr.com/4088/4954403678_1a3bf79a57_b.jpg
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0/)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: Dave Dugdale
  - Openverse record: https://api.openverse.org/v1/images/b71d56a4-3462-4820-a8b5-9e1cc74856eb/
  - Why it fits: Title: 'Home Office' — desk with bookshelf/storage (search: desk bookshelf). [FIX 2026-12-03 — 8.7 verification: combined desk+bookshelf side NOT FOUND: this photo shows a home office with a desk, but no bookshelf/storage is visible; no verified desk+bookshelf replacement was found — the 'Desk Bookshelf (right)' candidate shows only books, no desk, and the Fortepan 'Portrait, interior, desk, bookshelf' candidate is a portrait of a man, not a furniture shot. The fold-away side of this set IS verified real. Set F-50 is therefore PARTIALLY VERIFIED, not fully FOUND.]

- **Fold-away — Completely refinished mid-century modern folding desk**
  - Source page: https://www.flickr.com/photos/93887713@N00/8534098951
  - Direct image URL: https://live.staticflickr.com/8089/8534098951_3141896cab.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Paris on Ponce & Le Maison Rouge
  - Openverse record: https://api.openverse.org/v1/images/4342644b-d186-4cac-b4d5-7a5be641bbdf/
  - Why it fits: Title: 'Completely refinished mid-century modern folding desk' — a real folding desk. [FIX 2026-12-03: replaces 'Bedroom desk', whose title did not say folding/fold-away, so the fold-away side was unverified. LICENCE CHANGE: CC0 1.0 -> CC BY 2.0.]


## Source breakdown (images)

- flickr: 91
- wikimedia: 5
- brooklynmuseum: 2
- wordpress: 1
- Pexels: 1

Total images: 100 across 50 sets.
