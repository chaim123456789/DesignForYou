# Prompt 5 — Visual Image Library: Decor (Prompt 4 Cat 17 Art / Decor / Plants)

Date: 2026-12-03. Research Agent, READ ONLY. No posting, no messaging, no uploads. Links + metadata only — no image binaries downloaded. [FIX 2026-12-03: binaries now also downloaded to images/decor/ — see FIX note below.]

## Totals

- **Sets found: 50 out of 50**
- **Images verified: 100** (2 per set; every image has a source page, a licence, and a named creator/author — see 'Verification' below)
- **Images with a direct image URL: 100** (all 100 — FIX 2026-12-03: every Pexels direct URL completed and HEAD-verified; Openverse/Wikimedia URLs are verbatim from the APIs; Pexels URLs use the CDN form `images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1` except D-28B (.png) and D-29B (slug .jpg), whose exact URLs were taken from their photo pages.)

## Per-subcategory counts (sets)

- **17.1 art type: 9 sets** (18 images)
- **17.2 nature art: 9 sets** (18 images)
- **17.3 plants: 8 sets** (16 images)
- **17.4 decor / accessories: 8 sets** (16 images)
- **17.5 sense of place: 8 sets** (16 images)
- **17.6 pattern / motif: 8 sets** (16 images)

## Images by source

- Openverse: 42 images
- Pexels: 35 images
- Wikimedia Commons: 23 images


## FIX 2026-12-03 (Decor only)

- **Dedupe:** 5 entries replaced 1-for-1 with new verified Pexels images (same subcategory): D-29A, D-35A, D-41A, D-47A, D-50B — see `_FIX-Decor-report.md`. Decor still 50 sets / 100 images.
- **Direct image URLs:** completed for all 100 images and HEAD-checked (curl -I, browser User-Agent — plain curl got Flickr 429s; with a browser User-Agent all 100 returned 200). Two Pexels photos needed their exact CDN URL from the photo page (D-28B .png, D-29B slug .jpg); the generic .jpeg form 404s for those two.
- **Licence tag:** every entry now has a canonical `Licence tag:` line. Counts: Pexels 35, CC BY 2.0 11, CC BY-NC-ND 2.0 11, Public domain 11, CC BY-NC-SA 2.0 9, CC0 1.0 8, CC BY-SA 4.0 5, CC BY-NC 2.0 3, CC BY-SA 3.0 3, CC BY 3.0 1, CC BY 4.0 1, Public Domain Mark 1.0 1, CC BY-SA 2.0 1. ⚠️ 23 images are BY-NC / BY-NC-ND — NOT for commercial publishing (see report).
- **Downloads:** all 100 binaries downloaded to `images/decor/<SET-ID>/` (e.g. `images/decor/D-01/D-01-A.jpg`), file-magic verified as images. 100 downloaded / 0 failed.
- **Unsplash:** 0 added — single curl attempt to unsplash.com returned 307 'Authorization required' (blocked), same as before. No Unsplash links invented.

## Method

- **Openverse API** (`https://api.openverse.org/v1/images/?q=...`): 40 topic queries in the first pass plus 16 more in the second pass. Each API response states title, creator, licence, licence URL, the source (landing) page, and the direct image URL. Only results whose own title clearly matched the topic were picked. Openverse results here are CC-licensed photographs hosted on Flickr (and, in a few cases, Wikimedia Commons); the 'Source' line names the underlying host, and the source page is the Flickr/Wikimedia landing page the API returned.
- **Wikimedia Commons API** (`commons.wikimedia.org/w/api.php`, generator=search, `prop=imageinfo&iiprop=url|extmetadata`): 22 topic queries. Each response states the file page, direct upload.wikimedia.org URL, artist, and licence short name (e.g. CC BY-SA 4.0, CC0, Public domain). Used mainly for paintings, botanical illustration, sculpture, and patterns, where Commons' own metadata is strongest.
- **Pexels via browser search + browser.open**: Pexels photo pages were found with browser search (each result shows 'Photo by [name] on Pexels', 'License: Free', and a description). Three photo pages were opened directly and confirmed on the page itself (photographer, 'License: Free', description, and direct image URL): 4740485 (Ksenia Chernaya), 36218794 (Yassine Oukhadjou — that photo was D-35A originally; replaced in the FIX, still kept in Colours C-10), 30821350 (Didi Lecatompessy). For the other Pexels images, photographer + Free licence + description come from the Pexels search result for that photo page; the direct image URL is left as 'via Free download on the source page' rather than guessed, because Pexels' CDN URL form varies (one opened page used a slug path, another did not). [FIX 2026-12-03: the generic CDN form `images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1` was HEAD-verified 200 for 30 of the 32 Pexels images that lacked a direct URL; the 2 exceptions (D-28B, D-29B) had their exact CDN URLs taken from their photo pages. All 100 direct URLs are now in the file.]
- **Unsplash: 0 images in this pass.** The search tool returned no Unsplash photo pages for these queries, and direct curl access to unsplash.com was blocked by a bot check. Unsplash is still an allowed source, but no Unsplash image could be verified in this pass, so none is claimed.
- **Image-search CLI: not used.** Its results were mostly Pinterest/blog re-uploads, which are forbidden sources, so it was discarded.
- No Pinterest, Instagram, Google Images, or re-upload / no-licence image is included. No manufacturer catalogues were used.
- **Selection basis (honest limit):** images were picked on the source's own title and description, not by viewing every image. Where a contrast rests on the source description rather than a close visual check, the 'Why it fits' line says so (e.g. D-29, D-48). The three Pexels pages opened directly were confirmed visually in the page text (description + image).
- **Licences:** CC licences are recorded exactly as the source states them, including NC (non-commercial) and ND (no derivatives) variants. This file is a links list, not a republication of the images; anyone reusing an image must follow its stated licence. 'Public domain' / CC0 images need no permission.
- **Prompt 3 rule:** 50 sets is a POOL. Default quiz session is 10–15 sets, not 50 in one sitting.

## Gaps and weak spots (not hidden)

- **Unsplash: 0 images** (see Method — search returned no Unsplash photo pages; direct access bot-blocked). [FIX 2026-12-03: one more curl attempt to unsplash.com search returned 307 'Authorization required' — still blocked, 0 added, nothing invented.] A follow-up pass with live-browser access to unsplash.com could add Unsplash images, especially for living-room scenes.
- **17.1 gallery wall:** Openverse's 'gallery wall' results were all the Berlin Wall (East Side Gallery), not interior gallery walls, so D-02/D-07 use a Pexels living room with framed pictures instead of a dedicated gallery-wall photo.
- **17.3 single-plant side:** Openverse had almost no 'single potted plant in a minimal interior' results (0 for that exact query); the minimal side is covered with single-plant photos (snake plant, one potted plant) rather than a styled minimal room with one plant.
- **17.4 wooden decor:** Openverse's 'wooden decor' results were spam ('Only on Bonsoni!' repeated 12 times) and were not used; the wood/natural side of D-32 uses a Pexels wooden-chair photo instead.
- **17.4 gold/metallic:** only one usable gold image was found (Versailles gold, D-32); a dedicated gold-accessories search would strengthen this.
- **17.5 farmhouse:** only one creator's renovation photos (hownowdesign, Flickr) were usable; the farmhouse side of D-40 rests on that one 'Dining room: AFTER' photo.
- **17.6 plain rug / plain wall:** no usable 'plain rug' or 'plain painted wall' image was found (Openverse 'plain rug' returned unrelated festival photos), so D-47 contrasts a patterned rug with a bare-floor empty room, and D-49 contrasts wallpaper pattern with a textile pattern instead of a plain wall.
- **D-29 / D-48:** the 'plain sofa' side rests on the Pexels description (grey couch, Scandinavian, no cushions mentioned), not on a close-up; flagged in the entries themselves.

## The 50 sets

Each set: 2 images that look clearly different. Format per image: title; source page; direct image URL; licence; photographer / author; why it fits; how it was verified.

### D-01 Art type — abstract vs figurative [17.1 — art type]

- **A. Original Acrylic Abstract Painting on Canvas 'S6 LXVII'**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/132561248@N06/19005506079
  - Direct image URL: https://live.staticflickr.com/265/19005506079_c09d0f8f44_b.jpg
  - Licence: CC BY-NC-SA 2.0 (https://creativecommons.org/licenses/by-nc-sa/2.0/)
  - Licence tag: CC BY-NC-SA 2.0
  - Photographer / author: unconventional_paint
  - Why it fits: Abstract acrylic painting on canvas — non-figurative art with no recognisable subject.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. Oil Portrait Painting for Your Baby**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/38861831@N07/5528091013
  - Direct image URL: https://live.staticflickr.com/5139/5528091013_3e738bde16_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Tucia
  - Why it fits: Oil portrait painting of a person — figurative art with a human subject.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-02 Art type — one large artwork vs many small framed pictures [17.1 — art type]

- **A. 16x20' Acrylic Abstract Painting on Canvas 'S6 LXVI'**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/132561248@N06/19138518166
  - Direct image URL: https://live.staticflickr.com/3943/19138518166_05f6341124_b.jpg
  - Licence: CC BY-NC-SA 2.0 (https://creativecommons.org/licenses/by-nc-sa/2.0/)
  - Licence tag: CC BY-NC-SA 2.0
  - Photographer / author: unconventional_paint
  - Why it fits: One large (16x20in) acrylic abstract canvas — a single statement artwork.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. Square pictures at an exhibition**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/10361931@N06/4304581412
  - Direct image URL: https://live.staticflickr.com/4029/4304581412_f424b2e6d1_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Horia Varlan
  - Why it fits: Square pictures hung together at an exhibition — many small framed works as a group.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-03 Art type — sculpture vs wall painting [17.1 — art type]

- **A. Dan Graham sculpture, interior**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/32172174@N00/2953915455
  - Direct image URL: https://live.staticflickr.com/3067/2953915455_ef0184a65e_b.jpg
  - Licence: CC BY-NC-ND 2.0 (https://creativecommons.org/licenses/by-nc-nd/2.0/)
  - Licence tag: CC BY-NC-ND 2.0
  - Photographer / author: scsmith4
  - Why it fits: A Dan Graham sculpture photographed in an interior — three-dimensional art in a room.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. Original Abstract Seaside Landscape painting**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/164364467@N08/45694795062
  - Direct image URL: https://live.staticflickr.com/4825/45694795062_1135b60ce9_b.jpg
  - Licence: CC BY-NC-SA 2.0 (https://creativecommons.org/licenses/by-nc-sa/2.0/)
  - Licence tag: CC BY-NC-SA 2.0
  - Photographer / author: ArtTide
  - Why it fits: An original abstract seaside landscape painting — flat art made to hang on a wall.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-04 Art type — black-and-white photography vs colour painting [17.1 — art type]

- **A. File:Elderly man in Rhodes, Greece (black and white).jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Elderly_man_in_Rhodes,_Greece_(black_and_white).jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/f/fa/Elderly_man_in_Rhodes%2C_Greece_%28black_and_white%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: CC BY 3.0 (https://creativecommons.org/licenses/by/3.0)
  - Licence tag: CC BY 3.0
  - Photographer / author: Martin Hricko
  - Why it fits: Black-and-white photograph of an elderly man in Rhodes — monochrome photographic art.
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03
- **B. File:Hendrik Voogd - Italian landscape with Umbrella Pines.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Hendrik_Voogd_-_Italian_landscape_with_Umbrella_Pines.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/7/76/Hendrik_Voogd_-_Italian_landscape_with_Umbrella_Pines.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: Public domain
  - Licence tag: Public domain
  - Photographer / author: Hendrik Voogd
  - Why it fits: Hendrik Voogd's Italian landscape with umbrella pines — a colour oil painting (public domain).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03

### D-05 Art type — portrait vs landscape art [17.1 — art type]

- **A. File:Mona Lisa, by Leonardo da Vinci, from C2RMF retouched.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: Public domain
  - Licence tag: Public domain
  - Photographer / author: Leonardo da Vinci
  - Why it fits: Leonardo da Vinci's Mona Lisa — the classic portrait painting (public domain).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03
- **B. File:Mountain Landscape by Frederic Edwin Church.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Mountain_Landscape_by_Frederic_Edwin_Church.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/7/75/Mountain_Landscape_by_Frederic_Edwin_Church.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: Public domain
  - Licence tag: Public domain
  - Photographer / author: Frederic Edwin Church
  - Why it fits: Frederic Edwin Church's Mountain Landscape — a landscape painting with no people as subject (public domain).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03

### D-06 Art type — modern contemporary vs classical traditional [17.1 — art type]

- **A. Acrylic Abstract Painting on Canvas 'S6 LXVIII'**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/132561248@N06/19194873116
  - Direct image URL: https://live.staticflickr.com/363/19194873116_f1982f2997_b.jpg
  - Licence: CC BY-NC-SA 2.0 (https://creativecommons.org/licenses/by-nc-sa/2.0/)
  - Licence tag: CC BY-NC-SA 2.0
  - Photographer / author: unconventional_paint
  - Why it fits: Contemporary acrylic abstract painting on canvas — modern, non-traditional art.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. File:John Jay (Gilbert Stuart portrait).jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:John_Jay_(Gilbert_Stuart_portrait).jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/7/72/John_Jay_%28Gilbert_Stuart_portrait%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: Public domain
  - Licence tag: Public domain
  - Photographer / author: Gilbert Stuart
  - Why it fits: Gilbert Stuart's portrait of John Jay — a classical 18th/19th-century portrait (public domain).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03

### D-07 Art type — single artwork vs wall of framed pictures (in a living room) [17.1 — art type]

- **A. Acrylic Abstract Painting on Canvas 'S6 LXXXV'**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/132561248@N06/19403081470
  - Direct image URL: https://live.staticflickr.com/300/19403081470_89510f40fc_b.jpg
  - Licence: CC BY-NC-SA 2.0 (https://creativecommons.org/licenses/by-nc-sa/2.0/)
  - Licence tag: CC BY-NC-SA 2.0
  - Photographer / author: unconventional_paint
  - Why it fits: A single acrylic abstract canvas — one artwork on its own.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. Comfortable couch in cozy living room decorated with plant and framed pictures**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/comfortable-couch-in-cozy-living-room-decorated-with-plant-and-framed-pictures-5824517/
  - Direct image URL: https://images.pexels.com/photos/5824517/pexels-photo-5824517.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Charlotte May
  - Why it fits: A living-room wall with several framed pictures above a couch — many small framed works in a home.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03

### D-08 Art type — oil painting vs watercolour [17.1 — art type]

- **A. Oil Painting Landscape**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/21869422@N02/2171680491
  - Direct image URL: https://live.staticflickr.com/2213/2171680491_d6bf54b39a_b.jpg
  - Licence: CC BY-NC-ND 2.0 (https://creativecommons.org/licenses/by-nc-nd/2.0/)
  - Licence tag: CC BY-NC-ND 2.0
  - Photographer / author: wolfsojaart
  - Why it fits: An oil painting landscape — oils, the traditional opaque medium.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. File:Fishing boats moored - Impressionist Watercolour, Landscape by Henri Duhem c1910.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Fishing_boats_moored_-_Impressionist_Watercolour,_Landscape_by_Henri_Duhem_c1910.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/1/1e/Fishing_boats_moored_-_Impressionist_Watercolour%2C_Landscape_by_Henri_Duhem_c1910.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: Public domain
  - Licence tag: Public domain
  - Photographer / author: Henri Duhem (1860 - 1941, French)
  - Why it fits: Henri Duhem's impressionist watercolour of fishing boats moored — the transparent watercolour medium (public domain).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03

### D-09 Art type — bold colourful art vs muted winter palette [17.1 — art type]

- **A. colorful naive painting man riding bicycle men ride bicycles red blue green colors orange flowers painting art gallery tel aviv israel raphael perez big large pictures photo photos artist artists**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/99581103@N06/23982357225
  - Direct image URL: https://live.staticflickr.com/5836/23982357225_89504752bd.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Raphael Perez Israeli Artist
  - Why it fits: A colourful naive painting (man riding a bicycle, red/blue/green) — bold, saturated colour.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. File:Winter Landscape with Brabrand Church.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Winter_Landscape_with_Brabrand_Church.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/7/75/Winter_Landscape_with_Brabrand_Church.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: Public domain
  - Licence tag: Public domain
  - Photographer / author: Christian David Gebauer
  - Why it fits: Christian David Gebauer's Winter Landscape with Brabrand Church — a muted, pale winter palette (public domain).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03

### D-10 Nature art — botanical print vs landscape painting [17.2 — nature art]

- **A. Vintage botanical prints**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/60151072@N06/7976444283
  - Direct image URL: https://live.staticflickr.com/8457/7976444283_8d02ab6ddb_b.jpg
  - Licence: CC BY-NC-ND 2.0 (https://creativecommons.org/licenses/by-nc-nd/2.0/)
  - Licence tag: CC BY-NC-ND 2.0
  - Photographer / author: peonyandthistle
  - Why it fits: Vintage botanical prints — close, scientific-style plant illustration.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. File:Landscape with the Good Samaritan - Rembrandt.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Landscape_with_the_Good_Samaritan_-_Rembrandt.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/d/d2/Landscape_with_the_Good_Samaritan_-_Rembrandt.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: Public domain
  - Licence tag: Public domain
  - Photographer / author: Rembrandt
  - Why it fits: Rembrandt's Landscape with the Good Samaritan — a wide landscape painting (public domain).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03

### D-11 Nature art — seascape vs mountain landscape [17.2 — nature art]

- **A. File:Seascape Pourville (1881) Claude Monet – Collection Simonow (W662).jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Seascape_Pourville_(1881)_Claude_Monet_%E2%80%93_Collection_Simonow_(W662).jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/9/97/Seascape_Pourville_%281881%29_Claude_Monet_%E2%80%93_Collection_Simonow_%28W662%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: Public domain
  - Licence tag: Public domain
  - Photographer / author: Claude Monet
  - Why it fits: Claude Monet's Seascape, Pourville (1881) — the sea as subject (public domain).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03
- **B. File:'River in a Mountain Landscape', oil on canvas painting by John Mix Stanley, c. 1840s.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:%27River_in_a_Mountain_Landscape%27,_oil_on_canvas_painting_by_John_Mix_Stanley,_c._1840s.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/f/f0/%27River_in_a_Mountain_Landscape%27%2C_oil_on_canvas_painting_by_John_Mix_Stanley%2C_c._1840s.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: Public domain
  - Licence tag: Public domain
  - Photographer / author: John Mix Stanley
  - Why it fits: John Mix Stanley's River in a Mountain Landscape — mountains as subject (public domain).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03

### D-12 Nature art — floral art vs animal art [17.2 — nature art]

- **A. EUGÈNE HENRI CAUCHOIS (1850 - 1911) 'Summer Flowers with Hollyhocks'**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/40842447@N08/4084866069
  - Direct image URL: https://live.staticflickr.com/2771/4084866069_df60142b3a_b.jpg
  - Licence: CC BY-NC 2.0 (https://creativecommons.org/licenses/by-nc/2.0/)
  - Licence tag: CC BY-NC 2.0
  - Photographer / author: sofi01
  - Why it fits: Eugène Henri Cauchois, 'Summer Flowers with Hollyhocks' — flowers as the subject.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. Harry Hedgehog's exotic Holiday, Harry and the pregnant lioness**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/16105263@N00/65671937
  - Direct image URL: https://live.staticflickr.com/32/65671937_af54d2b96f_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Robin Hutton
  - Why it fits: An illustrated hedgehog scene ('Harry Hedgehog's exotic Holiday') — an animal as the subject.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-13 Nature art — forest vs desert [17.2 — nature art]

- **A. File:Gillis van Coninxloo - Forest Landscape - 38.70 - Detroit Institute of Arts.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Gillis_van_Coninxloo_-_Forest_Landscape_-_38.70_-_Detroit_Institute_of_Arts.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/6/63/Gillis_van_Coninxloo_-_Forest_Landscape_-_38.70_-_Detroit_Institute_of_Arts.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: Public domain
  - Licence tag: Public domain
  - Photographer / author: Gillis van Coninxloo
  - Why it fits: Gillis van Coninxloo's Forest Landscape — dense green woodland (public domain).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03
- **B. File:White Desert, Desert landscape, Egypt.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:White_Desert,_Desert_landscape,_Egypt.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/f/f9/White_Desert%2C_Desert_landscape%2C_Egypt.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0)
  - Licence tag: CC BY 4.0
  - Photographer / author: Vyacheslav Argenberg
  - Why it fits: White Desert landscape in Egypt — bare, pale desert with rock formations.
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03

### D-14 Nature art — watercolour nature vs oil landscape [17.2 — nature art]

- **A. File:Marsh Landscape, watercolour, 1880-1890.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Marsh_Landscape,_watercolour,_1880-1890.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/4/49/Marsh_Landscape%2C_watercolour%2C_1880-1890.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: Public domain
  - Licence tag: Public domain
  - Photographer / author: Stanisław Masłowski
  - Why it fits: Stanisław Masłowski's Marsh Landscape, watercolour 1880–1890 — watercolour nature study (public domain).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03
- **B. Bernhard Reinhold (1824-1892) oil painting landscape**
  - Source: Openverse (via wikimedia)
  - Source page: https://commons.wikimedia.org/w/index.php?curid=154358302
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/0/04/Bernhard_Reinhold_%281824-1892%29_oil_painting_landscape.jpg
  - Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/deed.en/)
  - Licence tag: CC0 1.0
  - Photographer / author: Mamounjo
  - Why it fits: Bernhard Reinhold (1824–1892) oil painting landscape — oil on canvas landscape.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-15 Nature art — close-up botanical detail vs wide mountain scene [17.2 — nature art]

- **A. File:Botanical illustration by Rosa Fiveash.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Botanical_illustration_by_Rosa_Fiveash.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/d/dc/Botanical_illustration_by_Rosa_Fiveash.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: CC0 (http://creativecommons.org/publicdomain/zero/1.0/deed.en)
  - Licence tag: CC0 1.0
  - Photographer / author: Rosa Catherine Fiveash
  - Why it fits: Botanical illustration by Rosa Fiveash — one plant shown in close detail (CC0).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03
- **B. Mountains landscape 1**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/47173113@N00/9127271170
  - Direct image URL: https://live.staticflickr.com/5457/9127271170_42c133847e_b.jpg
  - Licence: CC BY-NC-ND 2.0 (https://creativecommons.org/licenses/by-nc-nd/2.0/)
  - Licence tag: CC BY-NC-ND 2.0
  - Photographer / author: Joeri van Veen
  - Why it fits: A wide mountain landscape photograph — the whole scene, not a detail.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-16 Nature art — bright coastal light vs soft misty forest [17.2 — nature art]

- **A. File:Maine Seascape MET 0237-1.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Maine_Seascape_MET_0237-1.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/a/ae/Maine_Seascape_MET_0237-1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: CC0 (http://creativecommons.org/publicdomain/zero/1.0/deed.en)
  - Licence tag: CC0 1.0
  - Photographer / author: Constantin Westchiloff
  - Why it fits: Constantin Westchiloff's Maine Seascape — bright coastal light (CC0).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03
- **B. Orton effect on a morning forest landscape**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/31871636@N03/3538769058
  - Direct image URL: https://live.staticflickr.com/2189/3538769058_d06c496003_b.jpg
  - Licence: CC BY-NC-ND 2.0 (https://creativecommons.org/licenses/by-nc-nd/2.0/)
  - Licence tag: CC BY-NC-ND 2.0
  - Photographer / author: http://stephrando.fr.cr
  - Why it fits: A morning forest landscape with a soft Orton effect — misty, dreamy, low-contrast woodland.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-17 Nature art — vintage nature illustration vs modern nature photograph [17.2 — nature art]

- **A. VIntage Botanical Illustrations from 1930s book**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/60151072@N06/8166969014
  - Direct image URL: https://live.staticflickr.com/7135/8166969014_babaee178c_b.jpg
  - Licence: CC BY-NC-ND 2.0 (https://creativecommons.org/licenses/by-nc-nd/2.0/)
  - Licence tag: CC BY-NC-ND 2.0
  - Photographer / author: peonyandthistle
  - Why it fits: Vintage botanical illustrations from a 1930s book — old printed illustration style.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. File:Beech Forest (AU), Great Otway National Park, Beauchamp Falls -- 2019 -- 1271.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Beech_Forest_(AU),_Great_Otway_National_Park,_Beauchamp_Falls_--_2019_--_1271.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/4/4e/Beech_Forest_%28AU%29%2C_Great_Otway_National_Park%2C_Beauchamp_Falls_--_2019_--_1271.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0)
  - Licence tag: CC BY-SA 4.0
  - Photographer / author: Dietmar Rabich
  - Why it fits: Dietmar Rabich's 2019 photograph of beech forest in Great Otway National Park — a modern colour photograph.
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03

### D-18 Nature art — sky / clouds vs earth / desert ground [17.2 — nature art]

- **A. cloud, sky**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/68782296@N04/6343968849
  - Direct image URL: https://live.staticflickr.com/6046/6343968849_28e2a67616_b.jpg
  - Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
  - Licence tag: CC0 1.0
  - Photographer / author: bartoszjanusz
  - Why it fits: A cloud-and-sky photograph — the sky itself as the subject.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. desert landscape**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/8626145@N06/2830871561
  - Direct image URL: https://live.staticflickr.com/3175/2830871561_281ba9d627_b.jpg
  - Licence: CC BY-NC 2.0 (https://creativecommons.org/licenses/by-nc/2.0/)
  - Licence tag: CC BY-NC 2.0
  - Photographer / author: miss_ohara
  - Why it fits: A desert landscape photograph — dry earth and ground as the subject.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-19 Plants — many plants vs few / no plants [17.3 — plants]

- **A. Room with Plants and Sofa**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/room-with-plants-and-sofa-4740485/
  - Direct image URL: https://images.pexels.com/photos/4740485/pexels-photo-4740485.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Ksenia Chernaya
  - Why it fits: A living room full of lush indoor plants around a sofa and hammock — plants everywhere.
  - Verified: Pexels photo page opened directly and confirmed (photographer + 'License: Free' + direct image URL), 2026-12-03
- **B. Minimalist Sunlit Scandinavian Living Room Interior**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/minimalist-sunlit-scandinavian-living-room-interior-31594912/
  - Direct image URL: https://images.pexels.com/photos/31594912/pexels-photo-31594912.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Edmond Elshani
  - Why it fits: A serene, minimalist Scandinavian living room — almost no plants, furniture and light instead.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03

### D-20 Plants — large floor plant vs single small plant [17.3 — plants]

- **A. Monstera in Flowerpot in Corner**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/monstera-in-flowerpot-in-corner-19918989/
  - Direct image URL: https://images.pexels.com/photos/19918989/pexels-photo-19918989.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Sol Prem
  - Why it fits: A large monstera in a flowerpot in a room corner — one big floor plant.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03
- **B. Snake plant**
  - Source: Openverse (via wikimedia)
  - Source page: https://commons.wikimedia.org/w/index.php?curid=187920
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/9/91/Snake_plant.jpg
  - Licence: CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/)
  - Licence tag: CC BY-SA 3.0
  - Photographer / author: Martin Olsson (mnemo on wikipedia and commons, martin@minimum.se)
  - Why it fits: A single snake plant (Sansevieria) — one small, upright potted plant.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-21 Plants — hanging plants vs tabletop / window plant [17.3 — plants]

- **A. Three Hanging Baskets**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/8176740@N05/10762812986
  - Direct image URL: https://live.staticflickr.com/7397/10762812986_21b11c3b38_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: garryknight
  - Why it fits: Three hanging baskets — plants suspended above the floor.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. Potted plant in window light**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/94075184@N00/21730679900
  - Direct image URL: https://live.staticflickr.com/570/21730679900_c418132494_b.jpg
  - Licence: CC BY-NC-ND 2.0 (https://creativecommons.org/licenses/by-nc-nd/2.0/)
  - Licence tag: CC BY-NC-ND 2.0
  - Photographer / author: FotoGrazio
  - Why it fits: A potted plant in window light — a plant sitting on a surface by a window.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-22 Plants — lush indoor jungle vs one minimal plant [17.3 — plants]

- **A. Modern living room interior with furniture and assorted plants**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/modern-living-room-interior-with-furniture-and-assorted-plants-4740484/
  - Direct image URL: https://images.pexels.com/photos/4740484/pexels-photo-4740484.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Ksenia Chernaya
  - Why it fits: A living room with assorted potted plants and a hammock — a dense, jungle-like collection.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03
- **B. Potted Plant (6944b)**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/33140999@N07/4510978351
  - Direct image URL: https://live.staticflickr.com/2382/4510978351_8e977066fe_b.jpg
  - Licence: CC BY-NC 2.0 (https://creativecommons.org/licenses/by-nc/2.0/)
  - Licence tag: CC BY-NC 2.0
  - Photographer / author: H. Michael Arrighi
  - Why it fits: One single potted plant, photographed on its own — minimal and uncluttered.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-23 Plants — flowering plant vs green foliage only [17.3 — plants]

- **A. Scarlet Begonias in Bonsai**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/66477947@N00/2996913092
  - Direct image URL: https://live.staticflickr.com/3203/2996913092_3ab6be3147_b.jpg
  - Licence: CC BY-NC-SA 2.0 (https://creativecommons.org/licenses/by-nc-sa/2.0/)
  - Licence tag: CC BY-NC-SA 2.0
  - Photographer / author: the monk
  - Why it fits: Scarlet begonias in flower in a bonsai pot — a plant chosen for its blooms.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. Monstera Adansonii**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/63324741@N04/49254665343
  - Direct image URL: https://live.staticflickr.com/65535/49254665343_44aa270f29_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: spurekar
  - Why it fits: Monstera Adansonii — a green foliage plant with no flowers visible.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-24 Plants — trailing plant vs upright plant [17.3 — plants]

- **A. Torenia concolor. Trailing plant with blue to blue-purple flowers from May to November. Native to China, Laos, and Viet Nam. Edwards's Botanical Register v.32 (1846) [Sara Ann Drake]**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/97123293@N07/15145365721
  - Direct image URL: https://live.staticflickr.com/5563/15145365721_cf893cb0ae_b.jpg
  - Licence: Public Domain Mark 1.0 (https://creativecommons.org/publicdomain/mark/1.0/)
  - Licence tag: Public Domain Mark 1.0
  - Photographer / author: Swallowtail Garden Seeds
  - Why it fits: Torenia concolor, a trailing plant with blue flowers — growth hangs down.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. Snake Plant (Sansevieria trifasciata 'Laurentii')**
  - Source: Openverse (via wikimedia)
  - Source page: https://commons.wikimedia.org/w/index.php?curid=32807562
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/f/fb/Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg
  - Licence: CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/)
  - Licence tag: CC BY-SA 3.0
  - Photographer / author: Mokkie
  - Why it fits: An upright snake plant (Sansevieria trifasciata 'Laurentii') — stiff leaves growing straight up.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-25 Plants — plant in a clay pot vs plant in a hanging basket [17.3 — plants]

- **A. Succulent in Clay Pot**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/9422878@N08/10460170206
  - Direct image URL: https://live.staticflickr.com/5471/10460170206_69c4df4c79_b.jpg
  - Licence: CC BY-NC-ND 2.0 (https://creativecommons.org/licenses/by-nc-nd/2.0/)
  - Licence tag: CC BY-NC-ND 2.0
  - Photographer / author: Bill Gracey 27 Million Views
  - Why it fits: A succulent in a clay pot — a plant in a solid pot on a surface.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. File:A hanging basket at the Golden Jubilee, Yarn - geograph.org.uk - 3534348.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:A_hanging_basket_at_the_Golden_Jubilee,_Yarn_-_geograph.org.uk_-_3534348.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/b/bf/A_hanging_basket_at_the_Golden_Jubilee%2C_Yarn_-_geograph.org.uk_-_3534348.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: CC BY-SA 2.0 (https://creativecommons.org/licenses/by-sa/2.0)
  - Licence tag: CC BY-SA 2.0
  - Photographer / author: Ian S
  - Why it fits: A hanging basket at the Golden Jubilee — a plant in a suspended basket.
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03

### D-26 Plants — succulent / cactus vs leafy tropical plant [17.3 — plants]

- **A. Some of our potted succulent collection**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/15845498@N00/5331014669
  - Direct image URL: https://live.staticflickr.com/5203/5331014669_618ecd88d8_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: hortulus
  - Why it fits: A collection of potted succulents — small, fleshy, dry-climate plants.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. File:Monstera deliciosa - Wilhelma 01.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Monstera_deliciosa_-_Wilhelma_01.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/f/fa/Monstera_deliciosa_-_Wilhelma_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0)
  - Licence tag: CC BY-SA 3.0
  - Photographer / author: H. Zell
  - Why it fits: Monstera deliciosa at Wilhelma — a large, leafy tropical plant.
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03

### D-27 Decor / accessories — minimal decor vs layered decor [17.4 — decor / accessories]

- **A. Minimalist Vase with Greenery in Sunlit Room**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/plate-wood-plant-kitchen-6692146/
  - Direct image URL: https://images.pexels.com/photos/6692146/pexels-photo-6692146.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Tara Winstead
  - Why it fits: One minimalist vase with greenery on a wooden surface — a single, spare object.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03
- **B. Cozy Bohemian Interior with Plants and Mirror**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/cozy-bohemian-interior-with-plants-and-mirror-32801994/
  - Direct image URL: https://images.pexels.com/photos/32801994/pexels-photo-32801994.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Raymond Petrik
  - Why it fits: A bohemian room layered with plants, a mirror, and rustic objects — many things together.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03

### D-28 Decor / accessories — vases vs candles [17.4 — decor / accessories]

- **A. White Ceramic Vase on Wooden Table**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/white-ceramic-vase-on-wooden-table-11951543/
  - Direct image URL: https://images.pexels.com/photos/11951543/pexels-photo-11951543.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Maryam Kamavova
  - Why it fits: A white ceramic vase on a wooden table — a vase as the decorative object.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03
- **B. Small Table with Candles Standing between Sofas in Living Room**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/small-table-with-candles-standing-between-sofas-in-living-room-23916828/
  - Direct image URL: https://images.pexels.com/photos/23916828/pexels-photo-23916828/free-photo-of-small-table-with-candles-standing-between-sofas-in-living-room.png?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Ansar Muhammad
  - Why it fits: A small table with candles standing between sofas — candles as the decorative object.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03 [FIX 2026-12-03: direct image URL confirmed from the photo page and HEAD-verified (generic pexels-photo-23916828.jpeg form 404s — this photo's file is .png).]

### D-29 Decor / accessories — cushions and pillows vs plain sofa [17.4 — decor / accessories]

- **A. Throw Pillows and a Fur Blanket on a Couch**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/throw-pillows-and-a-fur-blanket-on-a-couch-14188395/
  - Direct image URL: https://images.pexels.com/photos/14188395/pexels-photo-14188395.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Luke de Moura
  - Why it fits: A sofa with fur throws and decorative pillows — cushions/pillows as the main decor, in a warm living room focused on soft textures.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03; direct image URL HEAD-verified 2026-12-03
- **B. Gray Couch Beside Window**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/gray-couch-beside-window-2459/
  - Direct image URL: https://images.pexels.com/photos/2459/stairs-home-loft-lifestyle.jpg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Life Of Pix
  - Why it fits: A plain grey couch beside a window in a loft — a sofa with no cushions visible in the description.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03 [FIX 2026-12-03: direct image URL confirmed from the photo page and HEAD-verified (generic pexels-photo-2459.jpeg form 404s — this photo's file is a slug .jpg).]

### D-30 Decor / accessories — styled bookshelf vs books-only library shelves [17.4 — decor / accessories]

- **A. bookshelf styling, in progress**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/52878154@N00/11465611703
  - Direct image URL: https://live.staticflickr.com/7425/11465611703_bfb94d6199_b.jpg
  - Licence: CC BY-NC-ND 2.0 (https://creativecommons.org/licenses/by-nc-nd/2.0/)
  - Licence tag: CC BY-NC-ND 2.0
  - Photographer / author: vee*
  - Why it fits: A bookshelf being styled with objects, not just books — 'bookshelf styling, in progress'.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. Books of Knowledge Picton Library Liverpool**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/24490288@N04/16711663295
  - Direct image URL: https://live.staticflickr.com/8595/16711663295_5cde3d5e4f_b.jpg
  - Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
  - Licence tag: CC0 1.0
  - Photographer / author: Terry Kearney
  - Why it fits: Formal library shelves at Picton Library, Liverpool — rows of books only, no styling objects.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-31 Decor / accessories — mirror decor vs wall-art decor [17.4 — decor / accessories]

- **A. Interior Design of a Living Room**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/interior-design-of-a-living-room-7973750/
  - Direct image URL: https://images.pexels.com/photos/7973750/pexels-photo-7973750.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Mieke Boogert
  - Why it fits: A bright living room with a mirror on the wall — a mirror as the wall decor.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03
- **B. Acrylic Abstract Painting on Canvas 'S6 LXV'**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/132561248@N06/18515250943
  - Direct image URL: https://live.staticflickr.com/3923/18515250943_3ab2442961_b.jpg
  - Licence: CC BY-NC-SA 2.0 (https://creativecommons.org/licenses/by-nc-sa/2.0/)
  - Licence tag: CC BY-NC-SA 2.0
  - Photographer / author: unconventional_paint
  - Why it fits: An acrylic abstract painting on canvas — a painting as the wall decor.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-32 Decor / accessories — gold / metallic vs wooden / natural [17.4 — decor / accessories]

- **A. Gold, Palais de Versailles**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/61533954@N00/20985472661
  - Direct image URL: https://live.staticflickr.com/5665/20985472661_1d5033f177_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: Dimitry B
  - Why it fits: Gold decoration at the Palais de Versailles — gilded, metallic, ornate.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. Brown Wooden Chair Between Potted Green Plant and Stool**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/brown-wooden-chair-between-potted-green-plant-and-stool-7193654/
  - Direct image URL: https://images.pexels.com/photos/7193654/pexels-photo-7193654.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: kaboompics
  - Why it fits: A brown wooden chair with a potted plant against white walls — wood and natural materials.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03

### D-33 Decor / accessories — many small accessories vs one statement accessory [17.4 — decor / accessories]

- **A. Vase with Plants, Stones and Book on Closet**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/vase-with-plants-stones-and-book-on-closet-8251393/
  - Direct image URL: https://images.pexels.com/photos/8251393/pexels-photo-8251393.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: PNW Production
  - Why it fits: A vase with plants, stones, and a book grouped on a closet — several small objects together.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03
- **B. Elegant Black Vase with Pampas in Bright Interior**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/elegant-black-vase-with-pampas-in-bright-interior-32168985/
  - Direct image URL: https://images.pexels.com/photos/32168985/pexels-photo-32168985.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: AJ Ahamad
  - Why it fits: One elegant black vase with pampas grass in a bright interior — a single statement piece.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03

### D-34 Decor / accessories — cosy textiles vs hard surfaces only [17.4 — decor / accessories]

- **A. A Cozy Couch with Pillows Near the Wooden Table**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/a-cozy-couch-with-pillows-near-the-wooden-table-7404941/
  - Direct image URL: https://images.pexels.com/photos/7404941/pexels-photo-7404941.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: cottonbro studio
  - Why it fits: A cozy couch with pillows near a wooden table, with burning candles — soft textiles everywhere.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03
- **B. File:Infinity mirror, hand-washing sink and wardrobes in the spa of Amantaka luxury Resort & Hotel in Luang Prabang Laos.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Infinity_mirror,_hand-washing_sink_and_wardrobes_in_the_spa_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/c/c4/Infinity_mirror%2C_hand-washing_sink_and_wardrobes_in_the_spa_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0)
  - Licence tag: CC BY-SA 4.0
  - Photographer / author: Basile Morin
  - Why it fits: An infinity mirror, hand-washing sink and wardrobes in a spa — hard surfaces (mirror, stone, glass) only.
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03

### D-35 Sense of place — Moroccan vs Japanese [17.5 — sense of place]

- **A. Modern Oriental Interior Design**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/modern-oriental-interior-design-4906453/
  - Direct image URL: https://images.pexels.com/photos/4906453/pexels-photo-4906453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Maria Orlova
  - Why it fits: A spacious Moroccan living room featuring an oriental chandelier and patterned tiles — Moroccan style.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03; direct image URL HEAD-verified 2026-12-03
- **B. Interior of home in oriental style**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/5472597/
  - Direct image URL: https://images.pexels.com/photos/5472597/pexels-photo-5472597.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Ryutaro Tsukata
  - Why it fits: A cozy, minimalist traditional Japanese room with tatami mats and wooden elements — Japanese style.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03

### D-36 Sense of place — Scandinavian vs Mediterranean [17.5 — sense of place]

- **A. Modern Scandinavian Style Living Room Interior**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/modern-scandinavian-style-living-room-interior-37834298/
  - Direct image URL: https://images.pexels.com/photos/37834298/pexels-photo-37834298.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Margo Evardson
  - Why it fits: A sleek, minimalist Scandinavian living room with white decor — Nordic style.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03
- **B. Exterior of terrace in resort hotel**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/exterior-of-terrace-in-resort-hotel-4906510/
  - Direct image URL: https://images.pexels.com/photos/4906510/pexels-photo-4906510.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Maria Orlova
  - Why it fits: A Mediterranean courtyard with lush citrus trees and classic architecture — Mediterranean style.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03

### D-37 Sense of place — coastal / beach vs mountain cabin [17.5 — sense of place]

- **A. Sofas by Window in Wooden House**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/sofas-by-window-in-wooden-house-8266748/
  - Direct image URL: https://images.pexels.com/photos/8266748/pexels-photo-8266748.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Erik Mclean
  - Why it fits: A bright living room with ocean views through large windows — coastal / beach house.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03
- **B. Case Mountain Cabin Interior with Lit Fireplace November 2024**
  - Source: Openverse (via wikimedia)
  - Source page: https://commons.wikimedia.org/w/index.php?curid=156037418
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/f/ff/Case_Mountain_Cabin_Interior_with_Lit_Fireplace_November_2024.jpg
  - Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/)
  - Licence tag: CC BY-SA 4.0
  - Photographer / author: Marty Aligata
  - Why it fits: A mountain cabin interior with a lit fireplace — a cabin in the mountains.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-38 Sense of place — Parisian vs industrial loft [17.5 — sense of place]

- **A. Le Cabrol - A Parisian Loft near Place Franz Listz**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/37503284@N03/8286391849
  - Direct image URL: https://live.staticflickr.com/8493/8286391849_5b35bd90c5_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: CSprotte
  - Why it fits: Le Cabrol, a Parisian loft near Place Franz Liszt — Parisian apartment style.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. Living Room With Green Plants and Brown Sofa Chairs**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/living-room-with-green-plants-and-brown-sofa-chairs-5644367/
  - Direct image URL: https://images.pexels.com/photos/5644367/pexels-photo-5644367.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Polina
  - Why it fits: A living room with industrial design, exposed brick walls, and classic furniture — an industrial loft.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03

### D-39 Sense of place — tropical vs desert [17.5 — sense of place]

- **A. West Indies Tropical**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/12172464@N06/1282344879
  - Direct image URL: https://live.staticflickr.com/1221/1282344879_4aa3e515dc.jpg
  - Licence: CC BY-NC-ND 2.0 (https://creativecommons.org/licenses/by-nc-nd/2.0/)
  - Licence tag: CC BY-NC-ND 2.0
  - Photographer / author: champagne.chic
  - Why it fits: 'West Indies Tropical' — a tropical interior.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. Castle in the desert (interior)**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/10395630@N06/4965757906
  - Direct image URL: https://live.staticflickr.com/4103/4965757906_4ea5b10fc4_b.jpg
  - Licence: CC BY-NC-SA 2.0 (https://creativecommons.org/licenses/by-nc-sa/2.0/)
  - Licence tag: CC BY-NC-SA 2.0
  - Photographer / author: clauori
  - Why it fits: 'Castle in the desert (interior)' — an interior in a desert setting.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-40 Sense of place — rustic farmhouse vs modern city apartment [17.5 — sense of place]

- **A. Dining room: AFTER**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/10251343@N05/6045146153
  - Direct image URL: https://live.staticflickr.com/6068/6045146153_105cf1447a.jpg
  - Licence: CC BY-NC-ND 2.0 (https://creativecommons.org/licenses/by-nc-nd/2.0/)
  - Licence tag: CC BY-NC-ND 2.0
  - Photographer / author: hownowdesign
  - Why it fits: A farmhouse dining room after renovation ('Dining room: AFTER') — rustic, lived-in style.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. Apartment with kitchen and TV**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/apartment-with-kitchen-and-tv-7195741/
  - Direct image URL: https://images.pexels.com/photos/7195741/pexels-photo-7195741.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Why it fits: A spacious modern apartment living room with sleek Scandinavian design — a modern city apartment.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03

### D-41 Sense of place — minimalist vs bohemian [17.5 — sense of place]

- **A. Sofa in a Minimalist Living Room**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/sofa-in-a-minimalist-living-room-15571770/
  - Direct image URL: https://images.pexels.com/photos/15571770/pexels-photo-15571770.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Muharrem Alper
  - Why it fits: A stylish minimalist living room featuring a beige sofa, arched windows, and modern decor — minimal style.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03; direct image URL HEAD-verified 2026-12-03
- **B. Top View of Decor**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/top-view-of-decor-5865767/
  - Direct image URL: https://images.pexels.com/photos/5865767/pexels-photo-5865767.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Rachel Claire
  - Why it fits: A bohemian top view of bowls, a potted plant, and a geometric carpet — boho style.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03

### D-42 Sense of place — Balinese retreat vs city loft [17.5 — sense of place]

- **A. Cozy Balinese Interior with Vaulted Ceiling**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/cozy-balinese-interior-with-vaulted-ceiling-30821350/
  - Direct image URL: https://images.pexels.com/photos/30821350/pexels-photo-30821350/free-photo-of-cozy-balinese-interior-with-vaulted-ceiling.jpeg?auto=compress&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Didi Lecatompessy
  - Why it fits: An inviting living room in Bali with wooden beams, bookshelves, and cozy sofas — a Balinese villa.
  - Verified: Pexels photo page opened directly and confirmed (photographer + 'License: Free' + direct image URL), 2026-12-03
- **B. View of a Loft Style Living Room with a Brown, Leather Sofa**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/view-of-a-loft-style-living-room-with-a-brown-leather-sofa-20337840/
  - Direct image URL: https://images.pexels.com/photos/20337840/pexels-photo-20337840.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Wendy Wei
  - Why it fits: A spacious loft-style living room with a brown leather sofa and large windows — a city loft.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03

### D-43 Pattern / motif — geometric vs floral [17.6 — pattern / motif]

- **A. File:Islamic geometric patterns (Aydar kadi mosque, Bitola, Macedonia).jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Islamic_geometric_patterns_(Aydar_kadi_mosque,_Bitola,_Macedonia).jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/c/cf/Islamic_geometric_patterns_%28Aydar_kadi_mosque%2C_Bitola%2C_Macedonia%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0)
  - Licence tag: CC BY-SA 4.0
  - Photographer / author: Petar Milošević
  - Why it fits: Islamic geometric patterns at the Aydar Kadi mosque — geometry as the motif.
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03
- **B. File:Floral Pattern Panel with Tankri script, Narbadeshwar Temple, Sujanpur Tihra, Hamirpur Himachal Pradesh.jpg**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Floral_Pattern_Panel_with_Tankri_script,_Narbadeshwar_Temple,_Sujanpur_Tihra,_Hamirpur_Himachal_Pradesh.jpg
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/8/88/Floral_Pattern_Panel_with_Tankri_script%2C_Narbadeshwar_Temple%2C_Sujanpur_Tihra%2C_Hamirpur_Himachal_Pradesh.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0)
  - Licence tag: CC BY-SA 4.0
  - Photographer / author: SpeakingArch
  - Why it fits: A floral pattern panel with Tankri script at Narbadeshwar Temple — flowers as the motif.
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03

### D-44 Pattern / motif — large-scale carpet pattern vs small-scale repeating motif [17.6 — pattern / motif]

- **A. Cozy Modern Living Room with Patterned Decor**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/34119222/
  - Direct image URL: https://images.pexels.com/photos/34119222/pexels-photo-34119222.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Joshua Bull
  - Why it fits: A modern living room with a large patterned carpet — a big, bold floor pattern.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03
- **B. William Morris 's (1834-1896) Violet**
  - Source: Openverse (via rawpixel)
  - Source page: https://www.rawpixel.com/image/496068/free-illustration-image-william-morris-pattern-flower
  - Direct image URL: https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcGQ0Mi0zMTk4OTEtamouanBn.jpg
  - Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
  - Licence tag: CC0 1.0
  - Photographer / author: themet
  - Why it fits: William Morris 'Violet' — a small-scale repeating floral motif (public-domain design, CC0 photo).
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-45 Pattern / motif — striped rug vs multicolour patterned rug [17.6 — pattern / motif]

- **A. Stylish interior design of light living room**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/stylish-interior-design-of-light-living-room-5590280/
  - Direct image URL: https://images.pexels.com/photos/5590280/pexels-photo-5590280.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Andrea Davis
  - Why it fits: A chic living room with a green sofa and a striped rug — stripes as the pattern.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03
- **B. Contemporary Living Room and Kitchen Design with a Colorful Rug**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/contemporary-living-room-and-kitchen-design-with-a-colorful-rug-8186478/
  - Direct image URL: https://images.pexels.com/photos/8186478/pexels-photo-8186478.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Curtis Adams
  - Why it fits: A modern living room with a colourful rug — many colours in the pattern.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03

### D-46 Pattern / motif — tribal / ethnic textile vs modern abstract motif [17.6 — pattern / motif]

- **A. African Textile Pattern**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/9822107@N08/4080593545
  - Direct image URL: https://live.staticflickr.com/3527/4080593545_bac7181202_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: shaire productions
  - Why it fits: An African textile pattern — a traditional ethnic motif.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. Acrylic Abstract Painting on Canvas 'S6 XCV'**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/132561248@N06/19951329615
  - Direct image URL: https://live.staticflickr.com/326/19951329615_49aff76d91_b.jpg
  - Licence: CC BY-NC-SA 2.0 (https://creativecommons.org/licenses/by-nc-sa/2.0/)
  - Licence tag: CC BY-NC-SA 2.0
  - Photographer / author: unconventional_paint
  - Why it fits: An acrylic abstract painting on canvas — a modern abstract motif.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03

### D-47 Pattern / motif — patterned rug vs bare floor / no rug [17.6 — pattern / motif]

- **A. A Blue Sofa with Cushions**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/a-blue-sofa-with-cushions-8135269/
  - Direct image URL: https://images.pexels.com/photos/8135269/pexels-photo-8135269.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Max Vakhtbovych
  - Why it fits: A stylish blue sofa with cushions on a patterned carpet — a patterned rug/carpet under the seating.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03; direct image URL HEAD-verified 2026-12-03
- **B. Interior of an Empty Industrial Room**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/interior-of-an-empty-industrial-room-18132317/
  - Direct image URL: https://images.pexels.com/photos/18132317/pexels-photo-18132317.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Yusuf Çelik
  - Why it fits: An empty industrial room with bare concrete walls and floor — no rug, no pattern.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03

### D-48 Pattern / motif — patterned / textured cushions vs plain grey sofa [17.6 — pattern / motif]

- **A. Sofa in Living Room**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/sofa-in-living-room-5942505/
  - Direct image URL: https://images.pexels.com/photos/5942505/pexels-photo-5942505.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: kaboompics
  - Why it fits: A modern leather sofa with a decorative pillow — a cushion with pattern/detail as the accent.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03
- **B. Gray Couch in the Living Room**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/gray-couch-in-the-living-room-9565787/
  - Direct image URL: https://images.pexels.com/photos/9565787/pexels-photo-9565787.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Taryn Elliott
  - Why it fits: A bright, airy Scandinavian living room with a plain grey couch — a plain sofa (cushion pattern not stated in the source description; see note).
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03

### D-49 Pattern / motif — wallpaper pattern vs textile pattern [17.6 — pattern / motif]

- **A. Rasch Textil Savannah**
  - Source: Openverse (via flickr)
  - Source page: https://www.flickr.com/photos/48267069@N03/16481893165
  - Direct image URL: https://live.staticflickr.com/8632/16481893165_0ef6b2ba11_b.jpg
  - Licence: CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/)
  - Licence tag: CC BY 2.0
  - Photographer / author: tapetenpics
  - Why it fits: Rasch Textil 'Savannah' — a patterned wallpaper / wall covering.
  - Verified: Openverse API response (licence + creator + source page stated by API), 2026-12-03
- **B. File:Striped floral dress silk, France, Neoclassical, 1780s, silk with satin and tabby stripes patterned in warp and weft floats - Royal Ontario Museum - DSC04331.JPG**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Striped_floral_dress_silk,_France,_Neoclassical,_1780s,_silk_with_satin_and_tabby_stripes_patterned_in_warp_and_weft_floats_-_Royal_Ontario_Museum_-_DSC04331.JPG
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/e/eb/Striped_floral_dress_silk%2C_France%2C_Neoclassical%2C_1780s%2C_silk_with_satin_and_tabby_stripes_patterned_in_warp_and_weft_floats_-_Royal_Ontario_Museum_-_DSC04331.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: CC0 (http://creativecommons.org/publicdomain/zero/1.0/deed.en)
  - Licence tag: CC0 1.0
  - Photographer / author: Daderot
  - Why it fits: A striped floral dress, silk, France, 1780s — a patterned textile (CC0).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03

### D-50 Pattern / motif — monochrome pattern vs colourful pattern [17.6 — pattern / motif]

- **A. File:Ornamental Symmetries PNG.png**
  - Source: Wikimedia Commons
  - Source page: https://commons.wikimedia.org/wiki/File:Ornamental_Symmetries_PNG.png
  - Direct image URL: https://upload.wikimedia.org/wikipedia/commons/5/56/Ornamental_Symmetries_PNG.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  - Licence: CC0 (http://creativecommons.org/publicdomain/zero/1.0/deed.en)
  - Licence tag: CC0 1.0
  - Photographer / author: Dendogg
  - Why it fits: Ornamental Symmetries — a black-and-white ornamental pattern (CC0).
  - Verified: Wikimedia Commons API response (licence + artist + file page stated by API), 2026-12-03
- **B. Close Up of Carpet**
  - Source: Pexels
  - Source page: https://www.pexels.com/photo/close-up-of-carpet-6786954/
  - Direct image URL: https://images.pexels.com/photos/6786954/pexels-photo-6786954.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1
  - Licence: Pexels Licence (shown as 'License: Free' on the photo page) (https://www.pexels.com/license/)
  - Licence tag: Pexels
  - Photographer / author: Polina
  - Why it fits: A close-up view of a colorful geometric fabric pattern with rich textures — a bright, multicolour pattern.
  - Verified: Pexels photo page found via browser search (photographer + 'License: Free' + description shown in search result), 2026-12-03; direct image URL HEAD-verified 2026-12-03

