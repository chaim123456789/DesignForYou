# Prompt 5 — Visual Image Library — 07 Mood — 50 Sets

**Category:** Mood (Prompt 4 Cat 11 Mood / Vibe / Feel). **Date:** 2026-12-03. **Research Agent — READ ONLY.** No posts, messages or uploads were made.

## Totals

- **Sets found: 50 out of 50**
- **Images verified: 150** (3 images per set; every image has a source page link, licence and creator verified via API — see Method)
- **Images NOT VERIFIED / excluded: 0 counted.** 83 No-Derivatives images found in the search pool (CC BY-ND / CC BY-NC-ND) were excluded and are not counted here.


## FIX 2026-12-03 (Mood only)

- **Dedupe:** 4 entries replaced 1-for-1 (M-08.3, M-13.3, M-32.1, M-33.1) — same subcategory, same licence CC BY 2.0, verified via Openverse API (page_size=20; larger pages return 401 for anonymous requests). See _FIX-Mood-report.md for old → new.
- **11.5 Fascination:** all 4 train-station / platform-hall images replaced with domestic living rooms (M-27.1, M-27.2, M-28.1, M-31.3), all CC BY 2.0 via Openverse. No train-station hall remains in 11.5.
- **Licence tags:** every entry now carries a "Licence tag:" line (canonical licence, exact version). BY-NC / BY-NC-SA count is unchanged — see report.
- **Downloads:** every image downloaded to images/mood/<SET-ID>/ and verified with `file` (see _FIX-Mood-report.md for Downloaded / Replaced / Failed counts). Direct URLs were HEAD-checked; Flickr (live.staticflickr.com) rate-limits in bursts (HTTP 429/403) — downloads were done slowly, sequentially, with retries.
- **Sets / images unchanged:** still 50 sets / 150 images.

## Per-subcategory counts

| Subcategory | Sets | Images |
|---|---|---|
| 11.1 Pleasure | 6 | 18 |
| 11.2 Calm vs energising | 7 | 21 |
| 11.3 Dominance / control | 6 | 18 |
| 11.4 Coherence | 6 | 18 |
| 11.5 Fascination | 6 | 18 |
| 11.6 Hominess | 6 | 18 |
| 11.7 Cosy vs spacious | 7 | 21 |
| 11.8 Luxurious vs simple | 6 | 18 |

## Method

1. Searched the **Openverse API** (`https://api.openverse.org/v1/images/?q=…`, 41 short queries, e.g. `minimalist bedroom`, `colorful living room`, `cozy fireplace`, `spacious loft`, `luxury hotel`, `cluttered room`, `family living room`, `grand hall`, `artistic interior`, `simple interior`) on 2026-12-03. Each API result states title, source, licence, licence version, creator, source-page URL (`foreign_landing_url`) and direct image URL — that API response is the verification for each image, as the brief allows ("via browser search/open, or API response that states licence+author"). A second pass used the same API with `source=wikimedia` to add Wikimedia Commons images.
2. **Spot-check:** one Wikimedia Commons file page was opened live in the browser and matched its API record (author EncMstr, living-room interior, Gordon House). Direct page fetches for Unsplash (blocked by policy) and Flickr (HTTP 403, access denied) failed, so Flickr source pages were **not** individually opened — verification for those images rests on the Openverse API responses. This is stated honestly here, not hidden.
3. **Selection rules:** only images whose title + search query both fit the subcategory; no image used twice; all licences are CC BY / BY-SA / BY-NC / BY-NC-SA, CC0 or Public Domain Mark. **No ND (No Derivatives) images were used**, because cropping for a quiz could count as a derivative. No Pinterest, Instagram, Google Images or unlicensed re-uploads were used. No image binaries were downloaded — this file is links + metadata only.
4. **Sources in this file:** Openverse results whose original host is Flickr (majority) or Wikimedia Commons. Count by original host: flickr 136, wikimedia 14. Count by licence: CC BY 50, CC BY-NC 13, CC BY-NC-SA 38, CC BY-SA 36, CC0 3, Public Domain Mark 10.
5. **Unsplash / Pexels gap (see Gaps below):** no Unsplash or Pexels image is verified in this file. Unsplash's search API returned 403 and its photo pages are blocked in this environment's text fetcher; Pexels search needs an API key. That is a follow-up pass, not a silent substitution.

## Licence notes — read before reusing these images

- **Attribution is required** for every CC BY-family image (BY, BY-SA, BY-NC, BY-NC-SA): credit the named photographer/creator, link the licence, and note changes if any. CC0 / Public Domain Mark images need no attribution, but crediting is still good practice.
- **NC (Non-Commercial) images must not be used commercially** — that includes a paid/published app or course. If Design for You becomes commercial, re-check every BY-NC / BY-NC-SA image or replace it with a BY / BY-SA / CC0 equivalent.
- **SA (ShareAlike) images:** any adapted version must be shared under the same licence.
- **No ND images are included**, so cropping/resizing for quiz use is not blocked by an ND term — but NC and SA terms above still apply.
- **Prompt 3 rule:** 50 sets is a POOL. The default quiz session is 10–15 sets, not 50 in one sitting.

## Gaps and honest caveats

- **Unsplash / Pexels: 0 images verified in this pass** (see Method step 5). The brief lists them as allowed, but they could not be verified here: Unsplash napi search = HTTP 403, Unsplash photo pages = blocked by fetch policy, Pexels = API key required. A follow-up pass with a live browser / Pexels key could add them; nothing unverified was invented to fill the gap.
- **Flickr pages not individually opened** (HTTP 403 on the one attempted fetch). Verification is the Openverse API record for each image. If a source page has since been deleted or re-licensed, re-check that link before publishing.
- **11.1 Pleasure — dark contrast pole is thin:** only 4 usable dark living-room images were found, so sets M-01–M-04 each use one dark image and M-05–M-06 contrast different kinds of pleasant room instead of dark vs bright.
- **11.3 Dominance — small-bedroom pole is partly one photographer's series:** two of the six small-bedroom images (M-14, M-19) are different shots of the same room by dejankrsmanovic; they are distinct photos, but a stricter pass could replace one.
- **11.5 Fascination — FIXED 2026-12-03:** the train-station / platform halls (São Bento, platform halls in M-27/M-28/M-31) were replaced with domestic living rooms; no non-domestic hall remains in 11.5.
- **11.8 Simple — generic titles:** several "simple" images are titled only "My living room" / "Living Room 2" / "Plain Bedroom"; fit is judged from the query (simple/minimal/plain) plus the title, not from a detailed description.
- **11.2 Calm — title caveat:** several calm images have file-style titles (e.g. `minimalist-bedroom-9`) rather than descriptions; fit is judged on the minimalist-bedroom query plus the pared-back bedroom subject, not on a detailed description.
- **Titles are the photographers' own** and are reproduced as given; a few are in other languages or are file-style names (e.g. `minimalist-bedroom-9`). Fit was judged on title + query, not by opening every image.

---

## The 50 sets

### M-01 — Pleasant sunlit living room vs dark living room [11.1]

Contrast: Pleasure: bright/pleasant vs dark/sombre. Subcategory: 11.1 Pleasure.

**M-01.1 — Beautiful living-room.**

- Source page: https://www.flickr.com/photos/96511847@N04/10798290264
- Direct image URL: https://live.staticflickr.com/2829/10798290264_ea1fd4754d_b.jpg
- Local file: images/mood/M-01/M-01-1.jpg
- Source: Openverse (original: Flickr)
- Licence: Public Domain Mark 1.0
- Licence tag: Public Domain Mark 1.0
- Photographer / author: Foto Miki Digital
- Why it fits: Attractive living room — pleasant, enjoyable mood (found via Openverse query "beautiful living room").

**M-01.2 — Sunny living room**

- Source page: https://www.flickr.com/photos/35034353562@N01/52132921666
- Direct image URL: https://live.staticflickr.com/65535/52132921666_ed9d24fbee_b.jpg
- Local file: images/mood/M-01/M-01-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: jessamyn
- Why it fits: Sun-filled living room — pleasant, uplifting mood (found via Openverse query "sunny living room").

**M-01.3 — Dark Living Room**

- Source page: https://www.flickr.com/photos/60925330@N00/3434194423
- Direct image URL: https://live.staticflickr.com/3411/3434194423_d37b9394b9_b.jpg
- Local file: images/mood/M-01/M-01-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: BuhSnarf
- Why it fits: Dark, moody living room — low-pleasure / sombre contrast (found via Openverse query "dark living room").


### M-02 — Beautiful luxury living room vs dark living room [11.1]

Contrast: Pleasure: beautiful/pleasant vs dark/sombre. Subcategory: 11.1 Pleasure.

**M-02.1 — Beautiful Living Room in Luxury Home**

- Source page: https://www.flickr.com/photos/96511847@N04/10560383496
- Direct image URL: https://live.staticflickr.com/5505/10560383496_977360f0eb_b.jpg
- Local file: images/mood/M-02/M-02-1.jpg
- Source: Openverse (original: Flickr)
- Licence: Public Domain Mark 1.0
- Licence tag: Public Domain Mark 1.0
- Photographer / author: Foto Miki Digital
- Why it fits: Attractive living room — pleasant, enjoyable mood (found via Openverse query "beautiful living room").

**M-02.2 — Uma sala de estar ensolarada (Kalanchoe - A sunny living room)**

- Source page: https://www.flickr.com/photos/25084431@N08/2455553776
- Direct image URL: https://live.staticflickr.com/3158/2455553776_f6920c58a0_b.jpg
- Local file: images/mood/M-02/M-02-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: introspectivo - Muito ocupado / Very busy
- Why it fits: Sun-filled living room — pleasant, uplifting mood (found via Openverse query "sunny living room").

**M-02.3 — Dark living room- Day 109**

- Source page: https://www.flickr.com/photos/64636204@N00/1007030570
- Direct image URL: https://live.staticflickr.com/1215/1007030570_c2d88b5362_b.jpg
- Local file: images/mood/M-02/M-02-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: JF Sebastian
- Why it fits: Dark, moody living room — low-pleasure / sombre contrast (found via Openverse query "dark living room").


### M-03 — Beautiful living room vs dark living room [11.1]

Contrast: Pleasure: beautiful/pleasant vs dark/sombre. Subcategory: 11.1 Pleasure.

**M-03.1 — Beautiful Living Room Design Ideas**

- Source page: https://www.flickr.com/photos/187837216@N04/49861694183
- Direct image URL: https://live.staticflickr.com/65535/49861694183_739fc94b5a_b.jpg
- Local file: images/mood/M-03/M-03-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: flooringclarity
- Why it fits: Attractive living room — pleasant, enjoyable mood (found via Openverse query "beautiful living room").

**M-03.2 — Sunny living room, earlier today**

- Source page: https://www.flickr.com/photos/22221172@N00/1850381782
- Direct image URL: https://live.staticflickr.com/2240/1850381782_3167ad1150_b.jpg
- Local file: images/mood/M-03/M-03-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: scriptingnews
- Why it fits: Sun-filled living room — pleasant, uplifting mood (found via Openverse query "sunny living room").

**M-03.3 — Living Room Redecoration**

- Source page: https://www.flickr.com/photos/98227537@N00/4314943948
- Direct image URL: https://live.staticflickr.com/2740/4314943948_bfcaa5d3d2_b.jpg
- Local file: images/mood/M-03/M-03-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC 2.0
- Licence tag: CC BY-NC 2.0
- Photographer / author: Paladin27
- Why it fits: Dark, moody living room — low-pleasure / sombre contrast (found via Openverse query "dark living room").


### M-04 — Woodwork living room vs home-cinema dark room [11.1]

Contrast: Pleasure: warm/pleasant vs dark/enclosed. Subcategory: 11.1 Pleasure.

**M-04.1 — Beautiful Living Room With Woodwork Design Ideas**

- Source page: https://www.flickr.com/photos/187837216@N04/49862231736
- Direct image URL: https://live.staticflickr.com/65535/49862231736_7027572994_b.jpg
- Local file: images/mood/M-04/M-04-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: flooringclarity
- Why it fits: Attractive living room — pleasant, enjoyable mood (found via Openverse query "beautiful living room").

**M-04.2 — sunny living room**

- Source page: https://www.flickr.com/photos/90973130@N00/4055846475
- Direct image URL: https://live.staticflickr.com/2763/4055846475_5952146b14_b.jpg
- Local file: images/mood/M-04/M-04-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: rambleonsylvie
- Why it fits: Sun-filled living room — pleasant, uplifting mood (found via Openverse query "sunny living room").

**M-04.3 — Living Room In Home Cinema Mode**

- Source page: https://www.flickr.com/photos/37803129@N00/260259716
- Direct image URL: https://live.staticflickr.com/83/260259716_ddba57d5dd_b.jpg
- Local file: images/mood/M-04/M-04-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: @yakobusan Jakob Montrasio
- Why it fits: Dark, moody living room — low-pleasure / sombre contrast (found via Openverse query "dark living room").


### M-05 — Pleasant living rooms and bedroom — three kinds of pleasure [11.1]

Contrast: Pleasure: varied pleasant rooms. Subcategory: 11.1 Pleasure.

**M-05.1 — Beautiful Living Room**

- Source page: https://www.flickr.com/photos/41463974@N00/38365909712
- Direct image URL: https://live.staticflickr.com/4517/38365909712_dcc0439b32_b.jpg
- Local file: images/mood/M-05/M-05-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC 2.0
- Licence tag: CC BY-NC 2.0
- Photographer / author: ronWLS
- Why it fits: Attractive living room — pleasant, enjoyable mood (found via Openverse query "beautiful living room").

**M-05.2 — beautiful living room on second floor**

- Source page: https://www.flickr.com/photos/17768424@N00/40345159
- Direct image URL: https://live.staticflickr.com/32/40345159_9c096b6790.jpg
- Local file: images/mood/M-05/M-05-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC 2.0
- Licence tag: CC BY-NC 2.0
- Photographer / author: 阿凱降
- Why it fits: Attractive living room — pleasant, enjoyable mood (found via Openverse query "beautiful living room").

**M-05.3 — Suite 1 private bedroom**

- Source page: https://www.flickr.com/photos/27089484@N04/2547029821
- Direct image URL: https://live.staticflickr.com/3194/2547029821_34fc773996_b.jpg
- Local file: images/mood/M-05/M-05-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: pleasantpointinn
- Why it fits: Pleasant bedroom — comfortable, enjoyable mood (found via Openverse query "pleasant bedroom").


### M-06 — Beautiful living room, sunny room, palace interior [11.1]

Contrast: Pleasure: varied pleasant rooms. Subcategory: 11.1 Pleasure.

**M-06.1 — 045 A Beautiful Living Room For An Unknown Animal**

- Source page: https://www.flickr.com/photos/196406308@N04/52893224096
- Direct image URL: https://live.staticflickr.com/65535/52893224096_bbf26ff96d_b.jpg
- Local file: images/mood/M-06/M-06-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC0 1.0
- Licence tag: CC0 1.0
- Photographer / author: The Fun Chronicles
- Why it fits: Attractive living room — pleasant, enjoyable mood (found via Openverse query "beautiful living room").

**M-06.2 — Sunny living room peona**

- Source page: https://www.flickr.com/photos/62891098@N07/15745468708
- Direct image URL: https://live.staticflickr.com/7514/15745468708_1be6c65307_b.jpg
- Local file: images/mood/M-06/M-06-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC 2.0
- Licence tag: CC BY-NC 2.0
- Photographer / author: __niki__
- Why it fits: Sun-filled living room — pleasant, uplifting mood (found via Openverse query "sunny living room").

**M-06.3 — The Beylerbeyi Palace**

- Source page: https://www.flickr.com/photos/8721758@N06/8394906036
- Direct image URL: https://live.staticflickr.com/8229/8394906036_2d6b290a5c_b.jpg
- Local file: images/mood/M-06/M-06-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Jorge Lascar
- Why it fits: Pleasant bedroom — comfortable, enjoyable mood (found via Openverse query "pleasant bedroom").


### M-07 — Minimalist calm bedroom vs colourful energising living room [11.2]

Contrast: Calm vs energising. Subcategory: 11.2 Calm vs energising.

**M-07.1 — minimalist-bedroom-9**

- Source page: https://www.flickr.com/photos/43015145@N04/3992312149
- Direct image URL: https://live.staticflickr.com/2457/3992312149_15f9ff570e.jpg
- Local file: images/mood/M-07/M-07-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: jingdianjiaju2
- Why it fits: Calm, pared-back bedroom — low stimulation, restful mood (found via Openverse query "minimalist bedroom").

**M-07.2 — Modern White Bedroom**

- Source page: https://www.flickr.com/photos/147489968@N06/29300374824
- Direct image URL: https://live.staticflickr.com/5540/29300374824_0bf616c24c_b.jpg
- Local file: images/mood/M-07/M-07-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Paintzen
- Why it fits: Bright white bedroom — calm, airy mood (found via Openverse query "white bedroom").

**M-07.3 — Colorful living room on a rainy day**

- Source page: https://www.flickr.com/photos/22221172@N00/435424102
- Direct image URL: https://live.staticflickr.com/152/435424102_6c885be743.jpg
- Local file: images/mood/M-07/M-07-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: scriptingnews
- Why it fits: Colourful living room — energising, stimulating mood (found via Openverse query "colorful living room").


### M-08 — Minimalist / simple white bedroom vs bold teal-lime living room [11.2]

Contrast: Calm vs energising. Subcategory: 11.2 Calm vs energising.

**M-08.1 — Minimalist Bedroom**

- Source page: https://www.flickr.com/photos/17423713@N03/34019365185
- Direct image URL: https://live.staticflickr.com/2894/34019365185_f41ce78d89_b.jpg
- Local file: images/mood/M-08/M-08-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: danielfoster437
- Why it fits: Calm, pared-back bedroom — low stimulation, restful mood (found via Openverse query "minimalist bedroom").

**M-08.2 — Simple White Bedroom**

- Source page: https://www.flickr.com/photos/147489968@N06/29844383171
- Direct image URL: https://live.staticflickr.com/8262/29844383171_2c23caa11c_b.jpg
- Local file: images/mood/M-08/M-08-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Paintzen
- Why it fits: Bright white bedroom — calm, airy mood (found via Openverse query "white bedroom").

**M-08.3 — Gray Teal Lime Blue Living Room**

- Source page: https://www.flickr.com/photos/60849758@N05/14230243382
- Direct image URL: https://live.staticflickr.com/5513/14230243382_8d4de33095_b.jpg
- Local file: images/mood/M-08/M-08-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: HAUS By Emily May
- Why it fits: Colourful living room — energising, stimulating mood (found via Openverse query "colorful living room"; FIX 2026-12-03: replaces the deduped M-08.3, same photographer/series as the original but a different photo).


### M-09 — Minimalist white bedroom vs vibrant palace interior [11.2]

Contrast: Calm vs energising. Subcategory: 11.2 Calm vs energising.

**M-09.1 — minimalist-bedroom-1**

- Source page: https://www.flickr.com/photos/43015145@N04/3993069472
- Direct image URL: https://live.staticflickr.com/2605/3993069472_c32f1fddb5.jpg
- Local file: images/mood/M-09/M-09-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: jingdianjiaju2
- Why it fits: Calm, pared-back bedroom — low stimulation, restful mood (found via Openverse query "minimalist bedroom").

**M-09.2 — White-bedroom-mexican-print-blanket**

- Source page: https://www.flickr.com/photos/54191935@N00/7050865335
- Direct image URL: https://live.staticflickr.com/7071/7050865335_e606ce3df6.jpg
- Local file: images/mood/M-09/M-09-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC 2.0
- Licence tag: CC BY-NC 2.0
- Photographer / author: coco+kelley
- Why it fits: Bright white bedroom — calm, airy mood (found via Openverse query "white bedroom").

**M-09.3 — Vibrant interior of Noor Mahal**

- Source page: https://commons.wikimedia.org/w/index.php?curid=131741104
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/4/4b/Vibrant_interior_of_Noor_Mahal.jpg
- Local file: images/mood/M-09/M-09-3.jpg
- Source: Openverse (original: Wikimedia Commons)
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: Maheen Arfa Abbasi
- Why it fits: Vibrant interior — energising, high-arousal mood (found via Openverse query "vibrant interior").


### M-10 — Minimalist bedroom and quiet corner vs bright playful living room [11.2]

Contrast: Calm vs energising. Subcategory: 11.2 Calm vs energising.

**M-10.1 — minimalist-bedroom-3**

- Source page: https://www.flickr.com/photos/43015145@N04/3993069578
- Direct image URL: https://live.staticflickr.com/2560/3993069578_6fb3424a10.jpg
- Local file: images/mood/M-10/M-10-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: jingdianjiaju2
- Why it fits: Calm, pared-back bedroom — low stimulation, restful mood (found via Openverse query "minimalist bedroom").

**M-10.2 — A Quiet Corner**

- Source page: https://www.flickr.com/photos/69706441@N03/33234332892
- Direct image URL: https://live.staticflickr.com/718/33234332892_430ae40604_b.jpg
- Local file: images/mood/M-10/M-10-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: PiktourUK
- Why it fits: Serene, uncluttered interior — calm mood (found via Openverse query "serene interior").

**M-10.3 — A young child engages with colorful toys on a table in a bright living room**

- Source page: https://commons.wikimedia.org/w/index.php?curid=191555350
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/5/5a/A_young_child_engages_with_colorful_toys_on_a_table_in_a_bright_living_room.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
- Local file: images/mood/M-10/M-10-3.jpg
- Source: Openverse (original: Wikimedia Commons)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Shixart1985
- Why it fits: Bright, vivid living room — energising mood (found via Openverse query "bright living room").


### M-11 — Minimalist bedroom and lime-white bedroom vs bright living room [11.2]

Contrast: Calm vs energising. Subcategory: 11.2 Calm vs energising.

**M-11.1 — minimalist-bedroom-2**

- Source page: https://www.flickr.com/photos/43015145@N04/3993069520
- Direct image URL: https://live.staticflickr.com/3511/3993069520_5e29dac1e4.jpg
- Local file: images/mood/M-11/M-11-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: jingdianjiaju2
- Why it fits: Calm, pared-back bedroom — low stimulation, restful mood (found via Openverse query "minimalist bedroom").

**M-11.2 — Lime and White Bedroom**

- Source page: https://www.flickr.com/photos/124705972@N06/14802041667
- Direct image URL: https://live.staticflickr.com/3861/14802041667_6c60f0033b_b.jpg
- Local file: images/mood/M-11/M-11-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC 2.0
- Licence tag: CC BY-NC 2.0
- Photographer / author: larkandlarks
- Why it fits: Bright white bedroom — calm, airy mood (found via Openverse query "white bedroom").

**M-11.3 — bright-living-room-sliding-door (Creative Commons)**

- Source page: https://www.flickr.com/photos/200871378@N03/53835316570
- Direct image URL: https://live.staticflickr.com/65535/53835316570_6f29ee1c8e_b.jpg
- Local file: images/mood/M-11/M-11-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: vcmxnajg1
- Why it fits: Bright, vivid living room — energising mood (found via Openverse query "bright living room").


### M-12 — Minimalist bedroom and white bedroom vs bright green-armchair room [11.2]

Contrast: Calm vs energising. Subcategory: 11.2 Calm vs energising.

**M-12.1 — minimalist-bedroom-4**

- Source page: https://www.flickr.com/photos/43015145@N04/3992311797
- Direct image URL: https://live.staticflickr.com/3074/3992311797_e86e2343e0.jpg
- Local file: images/mood/M-12/M-12-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: jingdianjiaju2
- Why it fits: Calm, pared-back bedroom — low stimulation, restful mood (found via Openverse query "minimalist bedroom").

**M-12.2 — This is what happens when you keep crayons in your white bedroom**

- Source page: https://www.flickr.com/photos/48889088588@N01/44787032
- Direct image URL: https://live.staticflickr.com/32/44787032_cbcd582a56_b.jpg
- Local file: images/mood/M-12/M-12-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: icyFrance
- Why it fits: Bright white bedroom — calm, airy mood (found via Openverse query "white bedroom").

**M-12.3 — A plush green velvet armchair occupies the corner of a bright living room**

- Source page: https://commons.wikimedia.org/w/index.php?curid=196834603
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/0/06/A_plush_green_velvet_armchair_occupies_the_corner_of_a_bright_living_room.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
- Local file: images/mood/M-12/M-12-3.jpg
- Source: Openverse (original: Wikimedia Commons)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Shixart1985
- Why it fits: Bright, vivid living room — energising mood (found via Openverse query "bright living room").


### M-13 — Minimalist bedroom and black-white bedroom vs bright staged living room [11.2]

Contrast: Calm vs energising. Subcategory: 11.2 Calm vs energising.

**M-13.1 — minimalist-bedroom-8**

- Source page: https://www.flickr.com/photos/43015145@N04/3993069898
- Direct image URL: https://live.staticflickr.com/2657/3993069898_70c4f92e87.jpg
- Local file: images/mood/M-13/M-13-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: jingdianjiaju2
- Why it fits: Calm, pared-back bedroom — low stimulation, restful mood (found via Openverse query "minimalist bedroom").

**M-13.2 — DSCF2476 Black and White Bedroom**

- Source page: https://www.flickr.com/photos/61385088@N03/5589394757
- Direct image URL: https://live.staticflickr.com/5148/5589394757_28135d2fc6_b.jpg
- Local file: images/mood/M-13/M-13-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: dreamcrone
- Why it fits: Bright white bedroom — calm, airy mood (found via Openverse query "white bedroom").

**M-13.3 — The living room sofa, brightly colored pillows, table, lamps, and art, staged Craftsman house, U District, Seattle, Washington, USA**

- Source page: https://www.flickr.com/photos/71401718@N00/5027516478
- Direct image URL: https://live.staticflickr.com/4103/5027516478_4df939c735_b.jpg
- Local file: images/mood/M-13/M-13-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Wonderlane
- Why it fits: Bright, vivid living room — energising mood (found via Openverse query "bright living room"; FIX 2026-12-03: replaces the deduped M-13.3).


### M-14 — Grand hall and formal living room vs small bedroom [11.3]

Contrast: Dominance/control: grand/formal vs small/enclosed. Subcategory: 11.3 Dominance / control.

**M-14.1 — New York City - Woolworth Building - Grand Hall Lobby Ceiling**

- Source page: https://www.flickr.com/photos/7156765@N05/51374705516
- Direct image URL: https://live.staticflickr.com/65535/51374705516_f76d09cd26_b.jpg
- Local file: images/mood/M-14/M-14-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: Onasill - Bill Badzo - 149 Million Views - Thank Y
- Why it fits: Grand, imposing hall — dominant, powerful feel (found via Openverse query "grand hall").

**M-14.2 — Custom oval ottoman for a formal Living Room**

- Source page: https://www.flickr.com/photos/9243453@N02/6200724362
- Direct image URL: https://live.staticflickr.com/6151/6200724362_7e4b484a9d_b.jpg
- Local file: images/mood/M-14/M-14-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: DesignFolly.com
- Why it fits: Formal living room — controlled, imposing feel (found via Openverse query "formal living room").

**M-14.3 — Small Bedroom Recording Studio**

- Source page: https://www.flickr.com/photos/155403590@N07/46148886084
- Direct image URL: https://live.staticflickr.com/4827/46148886084_b296810062_b.jpg
- Local file: images/mood/M-14/M-14-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: dejankrsmanovic
- Why it fits: Small enclosed bedroom — low dominance, sheltered feel (found via Openverse query "small bedroom").


### M-15 — Grand hall and formal living room vs small bedroom [11.3]

Contrast: Dominance/control: grand/formal vs small/enclosed. Subcategory: 11.3 Dominance / control.

**M-15.1 — DSC02472 - Grand Hall**

- Source page: https://www.flickr.com/photos/22490717@N02/43978350355
- Direct image URL: https://live.staticflickr.com/1941/43978350355_09789fe823_b.jpg
- Local file: images/mood/M-15/M-15-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: archer10 (Dennis)
- Why it fits: Grand, imposing hall — dominant, powerful feel (found via Openverse query "grand hall").

**M-15.2 — Formal living room**

- Source page: https://www.flickr.com/photos/55455788@N00/1300060004
- Direct image URL: https://live.staticflickr.com/1283/1300060004_da11ebb548.jpg
- Local file: images/mood/M-15/M-15-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: Lee Bennett
- Why it fits: Formal living room — controlled, imposing feel (found via Openverse query "formal living room").

**M-15.3 — small-bedroom-ideas-00**

- Source page: https://www.flickr.com/photos/75248774@N00/6346120633
- Direct image URL: https://live.staticflickr.com/6058/6346120633_2769aa72c7.jpg
- Local file: images/mood/M-15/M-15-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: Marica
- Why it fits: Small enclosed bedroom — low dominance, sheltered feel (found via Openverse query "small bedroom").


### M-16 — Grand hall and formal living room vs small bedroom [11.3]

Contrast: Dominance/control: grand/formal vs small/enclosed. Subcategory: 11.3 Dominance / control.

**M-16.1 — Le grand hall du Palais de la Découverte (Paris)**

- Source page: https://www.flickr.com/photos/72746018@N00/2549556235
- Direct image URL: https://live.staticflickr.com/3018/2549556235_206de7880a_b.jpg
- Local file: images/mood/M-16/M-16-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: dalbera
- Why it fits: Grand, imposing hall — dominant, powerful feel (found via Openverse query "grand hall").

**M-16.2 — Formal Living Room**

- Source page: https://www.flickr.com/photos/64825499@N00/724767720
- Direct image URL: https://live.staticflickr.com/1405/724767720_fda3388ceb_b.jpg
- Local file: images/mood/M-16/M-16-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: Brad Knowles
- Why it fits: Formal living room — controlled, imposing feel (found via Openverse query "formal living room").

**M-16.3 — Pilrig House - Small Bedroom**

- Source page: https://www.flickr.com/photos/82396843@N00/1455746154
- Direct image URL: https://live.staticflickr.com/1073/1455746154_e08a7a5104_b.jpg
- Local file: images/mood/M-16/M-16-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: Eleanor E
- Why it fits: Small enclosed bedroom — low dominance, sheltered feel (found via Openverse query "small bedroom").


### M-17 — Grand hall of justice and formal mansion living room vs small bedroom [11.3]

Contrast: Dominance/control: grand/formal vs small/enclosed. Subcategory: 11.3 Dominance / control.

**M-17.1 — Grand Hall de Justice de Palais de La Paix à La Haye Pays-Bas**

- Source page: https://commons.wikimedia.org/w/index.php?curid=8738221
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/8/8e/Grand_Hall_de_Justice_de_Palais_de_La_Paix_%C3%A0_La_Haye_Pays-Bas.jpg
- Local file: images/mood/M-17/M-17-1.jpg
- Source: Openverse (original: Wikimedia Commons)
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: Lybil BER
- Why it fits: Grand, imposing hall — dominant, powerful feel (found via Openverse query "grand hall").

**M-17.2 — File:Wufeng Lin Family Mansion and Garden, Residence of the Palace Guard, The Formal Living Room of the Great Flower Hall (Taiwan).jpg**

- Source page: https://commons.wikimedia.org/w/index.php?curid=62614441
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/7/76/Wufeng_Lin_Family_Mansion_and_Garden%2C_Residence_of_the_Palace_Guard%2C_The_Formal_Living_Room_of_the_Great_Flower_Hall_%28Taiwan%29.jpg
- Local file: images/mood/M-17/M-17-2.jpg
- Source: Openverse (original: Wikimedia Commons)
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: Mk2010
- Why it fits: Formal living room — controlled, imposing feel (found via Openverse query "formal living room").

**M-17.3 — Pilrig House - Small Bedroom**

- Source page: https://www.flickr.com/photos/82396843@N00/1454866071
- Direct image URL: https://live.staticflickr.com/1252/1454866071_3a6077ae23_b.jpg
- Local file: images/mood/M-17/M-17-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: Eleanor E
- Why it fits: Small enclosed bedroom — low dominance, sheltered feel (found via Openverse query "small bedroom").


### M-18 — Grand hall and formal living room vs small bedroom [11.3]

Contrast: Dominance/control: grand/formal vs small/enclosed. Subcategory: 11.3 Dominance / control.

**M-18.1 — DSC02510 - Grand Hall**

- Source page: https://www.flickr.com/photos/22490717@N02/29953677567
- Direct image URL: https://live.staticflickr.com/1941/29953677567_97cdd68380_b.jpg
- Local file: images/mood/M-18/M-18-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: archer10 (Dennis)
- Why it fits: Grand, imposing hall — dominant, powerful feel (found via Openverse query "grand hall").

**M-18.2 — Formal Living Room**

- Source page: https://www.flickr.com/photos/79938137@N03/7404212978
- Direct image URL: https://live.staticflickr.com/8152/7404212978_670fb0cbab.jpg
- Local file: images/mood/M-18/M-18-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: EdiSellsTulsa
- Why it fits: Formal living room — controlled, imposing feel (found via Openverse query "formal living room").

**M-18.3 — Small bedroom**

- Source page: https://www.flickr.com/photos/65781065@N00/4317647538
- Direct image URL: https://live.staticflickr.com/2579/4317647538_52b66b28e1_b.jpg
- Local file: images/mood/M-18/M-18-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Andrea Pokrzywinski
- Why it fits: Small enclosed bedroom — low dominance, sheltered feel (found via Openverse query "small bedroom").


### M-19 — High ceilings vs small bedroom studio [11.3]

Contrast: Dominance/control: high/imposing vs small/enclosed. Subcategory: 11.3 Dominance / control.

**M-19.1 — clear spacious place makes it easier to navigate (high ceilings) and CLEAR signs to mark...**

- Source page: https://www.flickr.com/photos/70285332@N00/4902098533
- Direct image URL: https://live.staticflickr.com/4137/4902098533_ae81acdcc4_b.jpg
- Local file: images/mood/M-19/M-19-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: ▓▒░ TORLEY ░▒▓
- Why it fits: High-ceiling room — dominant, imposing feel (found via Openverse query "high ceiling").

**M-19.2 — High Ceiling**

- Source page: https://www.flickr.com/photos/14922165@N00/8547395690
- Direct image URL: https://live.staticflickr.com/8100/8547395690_219e7c1895_b.jpg
- Local file: images/mood/M-19/M-19-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Nicholas_T
- Why it fits: High-ceiling room — dominant, imposing feel (found via Openverse query "high ceiling").

**M-19.3 — Small Bedroom Studio**

- Source page: https://www.flickr.com/photos/155403590@N07/46795883802
- Direct image URL: https://live.staticflickr.com/7843/46795883802_1eece64abc_b.jpg
- Local file: images/mood/M-19/M-19-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: dejankrsmanovic
- Why it fits: Small enclosed bedroom — low dominance, sheltered feel (found via Openverse query "small bedroom").


### M-20 — Coherent modern living room vs cluttered room [11.4]

Contrast: Coherence: unified vs cluttered. Subcategory: 11.4 Coherence.

**M-20.1 — Relaxed Modern Living Room**

- Source page: https://www.flickr.com/photos/109249103@N05/12221757635
- Direct image URL: https://live.staticflickr.com/7458/12221757635_f1ddeb72eb_b.jpg
- Local file: images/mood/M-20/M-20-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: outreachr.com
- Why it fits: Modern living room with matching scheme — coherent feel (found via Openverse query "modern living room").

**M-20.2 — Modern Living Room Design**

- Source page: https://www.flickr.com/photos/147489968@N06/29813589182
- Direct image URL: https://live.staticflickr.com/8456/29813589182_fdb0fda8b5_b.jpg
- Local file: images/mood/M-20/M-20-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Paintzen
- Why it fits: Modern living room with matching scheme — coherent feel (found via Openverse query "modern living room").

**M-20.3 — cluttered room**

- Source page: https://www.flickr.com/photos/39136843@N05/3708751423
- Direct image URL: https://live.staticflickr.com/2504/3708751423_036214166d.jpg
- Local file: images/mood/M-20/M-20-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Paper Cat
- Why it fits: Cluttered room — incoherent, disordered contrast (found via Openverse query "cluttered room").


### M-21 — Coherent modern loft living room vs cluttered room [11.4]

Contrast: Coherence: unified vs cluttered. Subcategory: 11.4 Coherence.

**M-21.1 — Modern living room interior | Design Loft**

- Source page: https://www.flickr.com/photos/96511847@N04/10798143964
- Direct image URL: https://live.staticflickr.com/3797/10798143964_5fc2e95a00_b.jpg
- Local file: images/mood/M-21/M-21-1.jpg
- Source: Openverse (original: Flickr)
- Licence: Public Domain Mark 1.0
- Licence tag: Public Domain Mark 1.0
- Photographer / author: Foto Miki Digital
- Why it fits: Modern living room with matching scheme — coherent feel (found via Openverse query "modern living room").

**M-21.2 — bright interior design of modern living room**

- Source page: https://www.flickr.com/photos/96511847@N04/10560644186
- Direct image URL: https://live.staticflickr.com/7378/10560644186_6931775a00_b.jpg
- Local file: images/mood/M-21/M-21-2.jpg
- Source: Openverse (original: Flickr)
- Licence: Public Domain Mark 1.0
- Licence tag: Public Domain Mark 1.0
- Photographer / author: Foto Miki Digital
- Why it fits: Modern living room with matching scheme — coherent feel (found via Openverse query "modern living room").

**M-21.3 — Cluttered Room**

- Source page: https://www.flickr.com/photos/7955505@N05/1452298183
- Direct image URL: https://live.staticflickr.com/1330/1452298183_cf625ffe05.jpg
- Local file: images/mood/M-21/M-21-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: Curious Expeditions
- Why it fits: Cluttered room — incoherent, disordered contrast (found via Openverse query "cluttered room").


### M-22 — Coherent modern living room vs messy living room [11.4]

Contrast: Coherence: unified vs messy. Subcategory: 11.4 Coherence.

**M-22.1 — Modern living room interior | Design Loft**

- Source page: https://www.flickr.com/photos/96511847@N04/9200493419
- Direct image URL: https://live.staticflickr.com/3768/9200493419_60e8f1ee79_b.jpg
- Local file: images/mood/M-22/M-22-1.jpg
- Source: Openverse (original: Flickr)
- Licence: Public Domain Mark 1.0
- Licence tag: Public Domain Mark 1.0
- Photographer / author: Foto Miki Digital
- Why it fits: Modern living room with matching scheme — coherent feel (found via Openverse query "modern living room").

**M-22.2 — Modern living room**

- Source page: https://www.flickr.com/photos/96511847@N04/9200932367
- Direct image URL: https://live.staticflickr.com/3745/9200932367_e7d095cd99_b.jpg
- Local file: images/mood/M-22/M-22-2.jpg
- Source: Openverse (original: Flickr)
- Licence: Public Domain Mark 1.0
- Licence tag: Public Domain Mark 1.0
- Photographer / author: Foto Miki Digital
- Why it fits: Modern living room with matching scheme — coherent feel (found via Openverse query "modern living room").

**M-22.3 — our messy living room**

- Source page: https://www.flickr.com/photos/99357189@N00/8836686232
- Direct image URL: https://live.staticflickr.com/7431/8836686232_bf37f594f8_b.jpg
- Local file: images/mood/M-22/M-22-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: dolanh
- Why it fits: Messy living room — incoherent, disordered contrast (found via Openverse query "messy living room").


### M-23 — Coherent modern living room with fireplace vs messy living room [11.4]

Contrast: Coherence: unified vs messy. Subcategory: 11.4 Coherence.

**M-23.1 — modern living room**

- Source page: https://www.flickr.com/photos/96511847@N04/9203762080
- Direct image URL: https://live.staticflickr.com/3702/9203762080_23f7b38ef9_b.jpg
- Local file: images/mood/M-23/M-23-1.jpg
- Source: Openverse (original: Flickr)
- Licence: Public Domain Mark 1.0
- Licence tag: Public Domain Mark 1.0
- Photographer / author: Foto Miki Digital
- Why it fits: Modern living room with matching scheme — coherent feel (found via Openverse query "modern living room").

**M-23.2 — Modern living room with fireplace**

- Source page: https://www.flickr.com/photos/96511847@N04/9203093348
- Direct image URL: https://live.staticflickr.com/3741/9203093348_25ce7555fe_b.jpg
- Local file: images/mood/M-23/M-23-2.jpg
- Source: Openverse (original: Flickr)
- Licence: Public Domain Mark 1.0
- Licence tag: Public Domain Mark 1.0
- Photographer / author: Foto Miki Digital
- Why it fits: Modern living room with matching scheme — coherent feel (found via Openverse query "modern living room").

**M-23.3 — The messy living room**

- Source page: https://www.flickr.com/photos/80897558@N05/7937814582
- Direct image URL: https://live.staticflickr.com/8308/7937814582_51454f120c_b.jpg
- Local file: images/mood/M-23/M-23-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: ramblinbears
- Why it fits: Messy living room — incoherent, disordered contrast (found via Openverse query "messy living room").


### M-24 — Coherent modern apartment and master bedroom vs messy living room [11.4]

Contrast: Coherence: unified vs messy. Subcategory: 11.4 Coherence.

**M-24.1 — Modern living room apartment**

- Source page: https://www.flickr.com/photos/96511847@N04/9199967533
- Direct image URL: https://live.staticflickr.com/2814/9199967533_4f53389600_b.jpg
- Local file: images/mood/M-24/M-24-1.jpg
- Source: Openverse (original: Flickr)
- Licence: Public Domain Mark 1.0
- Licence tag: Public Domain Mark 1.0
- Photographer / author: Foto Miki Digital
- Why it fits: Modern living room with matching scheme — coherent feel (found via Openverse query "modern living room").

**M-24.2 — Desain Kamar Tidur Idaman - Luxurious Master Bedroom**

- Source page: https://www.flickr.com/photos/12716188@N04/4308986016
- Direct image URL: https://live.staticflickr.com/4001/4308986016_91c66753b3.jpg
- Local file: images/mood/M-24/M-24-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Gambar Rumah + Desain Interior ANNAHAPE GALLERY
- Why it fits: Harmonious interior — coherent, unified feel (found via Openverse query "harmonious interior").

**M-24.3 — Messy Living Room**

- Source page: https://www.flickr.com/photos/73542937@N00/3841975642
- Direct image URL: https://live.staticflickr.com/2482/3841975642_3abb840c1c_b.jpg
- Local file: images/mood/M-24/M-24-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: Joseph Cote
- Why it fits: Messy living room — incoherent, disordered contrast (found via Openverse query "messy living room").


### M-25 — Coherent modern living room and symmetrical hall vs messy living room [11.4]

Contrast: Coherence: unified vs messy. Subcategory: 11.4 Coherence.

**M-25.1 — ETC Wallpaper - Modern Living Room**

- Source page: https://www.flickr.com/photos/149639283@N08/37894176234
- Direct image URL: https://live.staticflickr.com/4516/37894176234_0159a5d67d_b.jpg
- Local file: images/mood/M-25/M-25-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC0 1.0
- Licence tag: CC0 1.0
- Photographer / author: EthereumClassic
- Why it fits: Modern living room with matching scheme — coherent feel (found via Openverse query "modern living room").

**M-25.2 — Hall of Supreme Harmony interior 2010 April**

- Source page: https://commons.wikimedia.org/w/index.php?curid=27730845
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/4/47/Hall_of_Supreme_Harmony_interior_2010_April.jpg
- Local file: images/mood/M-25/M-25-2.jpg
- Source: Openverse (original: Wikimedia Commons)
- Licence: CC BY-SA 3.0
- Licence tag: CC BY-SA 3.0
- Photographer / author: Morio
- Why it fits: Harmonious interior — coherent, unified feel (found via Openverse query "harmonious interior").

**M-25.3 — Epic messy living room light**

- Source page: https://www.flickr.com/photos/86485297@N00/11358754553
- Direct image URL: https://live.staticflickr.com/7298/11358754553_9b0ce44632_b.jpg
- Local file: images/mood/M-25/M-25-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: tylerkaraszewski
- Why it fits: Messy living room — incoherent, disordered contrast (found via Openverse query "messy living room").


### M-26 — Artistic interiors vs an intriguing room [11.5]

Contrast: Fascination: art-filled vs intriguing. Subcategory: 11.5 Fascination.

**M-26.1 — Artistic Interiors : Designing with Fine Art Collections**

- Source page: https://www.flickr.com/photos/51422860@N05/23289516829
- Direct image URL: https://live.staticflickr.com/673/23289516829_1ded0d2411.jpg
- Local file: images/mood/M-26/M-26-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: DI Library
- Why it fits: Artistic interior — fascinating, intriguing mood (found via Openverse query "artistic interior").

**M-26.2 — Coin Operated Artist INterior**

- Source page: https://www.flickr.com/photos/43541636@N00/6004400653
- Direct image URL: https://live.staticflickr.com/6010/6004400653_d30dc2d6fe.jpg
- Local file: images/mood/M-26/M-26-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Smoobs
- Why it fits: Artistic interior — fascinating, intriguing mood (found via Openverse query "artistic interior").

**M-26.3 — The Interesting Room**

- Source page: https://www.flickr.com/photos/40775084@N05/34945052275
- Direct image URL: https://live.staticflickr.com/4252/34945052275_59fed832da_b.jpg
- Local file: images/mood/M-26/M-26-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC 2.0
- Licence tag: CC BY-NC 2.0
- Photographer / author: Kool Cats Photography over 15 Million Views
- Why it fits: Interesting room — fascinating, curiosity-arousing mood (found via Openverse query "interesting room").


### M-27 — Artistic / eclectic domestic living rooms vs interesting room [11.5]

Contrast: Fascination: art-filled domestic rooms vs intriguing room. Subcategory: 11.5 Fascination.

**M-27.1 — An artist's living room, fireplace, pink wall, Our Lady of Guadalupe, stained glass candle holders, gold plate, painting by Linda Lane, card, poster, TV, rockstar, frame, fire, screen, clock, Seattle, Washington, USA**

- Source page: https://www.flickr.com/photos/71401718@N00/6470002329
- Direct image URL: https://live.staticflickr.com/7014/6470002329_7af5be591e_b.jpg
- Local file: images/mood/M-27/M-27-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Wonderlane
- Why it fits: Artistic domestic living room — fascinating, intriguing mood (found via Openverse query "artistic living room"; FIX 2026-12-03: replaces the São Bento train-station hall — now a domestic room).

**M-27.2 — Eclectic Living Room**

- Source page: https://www.flickr.com/photos/8260474@N07/5956188377
- Direct image URL: https://live.staticflickr.com/6021/5956188377_22f0d7f8b1_b.jpg
- Local file: images/mood/M-27/M-27-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: flossyflotsam
- Why it fits: Eclectic domestic living room — fascinating, attention-holding mood (found via Openverse query "eclectic living room"; FIX 2026-12-03: replaces Platform hall 1 — now a domestic room).

**M-27.3 — Interesting Room**

- Source page: https://www.flickr.com/photos/28045633@N00/53775116704
- Direct image URL: https://live.staticflickr.com/65535/53775116704_cc5880d2a4_b.jpg
- Local file: images/mood/M-27/M-27-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Howard J Duncan
- Why it fits: Interesting room — fascinating, curiosity-arousing mood (found via Openverse query "interesting room").


### M-28 — Unique domestic living room vs unique interior and interesting room [11.5]

Contrast: Fascination: unusual domestic rooms vs intriguing room. Subcategory: 11.5 Fascination.

**M-28.1 — Unique Living Room Furniture And Wall Design Ideas**

- Source page: https://www.flickr.com/photos/187837216@N04/49862244081
- Direct image URL: https://live.staticflickr.com/65535/49862244081_c145d35b99_b.jpg
- Local file: images/mood/M-28/M-28-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: flooringclarity
- Why it fits: Unusual domestic living room — fascinating, attention-holding mood (found via Openverse query "unique living room"; FIX 2026-12-03: replaces Platform hall 4 — now a domestic room).

**M-28.2 — #widthdesignheight www.wxdxh.co.kr #unique #interior #designer**

- Source page: https://www.flickr.com/photos/100029768@N02/36612868590
- Direct image URL: https://live.staticflickr.com/4435/36612868590_287a9d1ce2_b.jpg
- Local file: images/mood/M-28/M-28-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: simonwilliamsim
- Why it fits: Unusual interior — fascinating, attention-holding mood (found via Openverse query "unique interior").

**M-28.3 — An interesting room.**

- Source page: https://www.flickr.com/photos/42185833@N00/3140074306
- Direct image URL: https://live.staticflickr.com/3264/3140074306_ef069d7c22.jpg
- Local file: images/mood/M-28/M-28-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: katherine.a
- Why it fits: Interesting room — fascinating, curiosity-arousing mood (found via Openverse query "interesting room").


### M-29 — Unique inn interior, interesting room, graffiti-portrait room [11.5]

Contrast: Fascination: three kinds of intriguing room. Subcategory: 11.5 Fascination.

**M-29.1 — Unique Interiors (Was The Flying Dutchman Inn) 96-100 Colne Road, Brierfield, Nelson, Lancashire BB9 5NN**

- Source page: https://www.flickr.com/photos/83484306@N00/10459214915
- Direct image URL: https://live.staticflickr.com/5516/10459214915_807e478167_b.jpg
- Local file: images/mood/M-29/M-29-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: mrrobertwade (wadey)
- Why it fits: Unusual interior — fascinating, attention-holding mood (found via Openverse query "unique interior").

**M-29.2 — interesting room**

- Source page: https://www.flickr.com/photos/11994783@N04/3380344751
- Direct image URL: https://live.staticflickr.com/3610/3380344751_3ddcc79247_b.jpg
- Local file: images/mood/M-29/M-29-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: onemorechris
- Why it fits: Interesting room — fascinating, curiosity-arousing mood (found via Openverse query "interesting room").

**M-29.3 — Battery Steele (1942) – Paul Brahms, Artist: interior room: graffiti portrait**

- Source page: https://www.flickr.com/photos/34619038@N00/9512079170
- Direct image URL: https://live.staticflickr.com/3793/9512079170_ec6a4b9cdf_b.jpg
- Local file: images/mood/M-29/M-29-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: origamidon
- Why it fits: Artistic interior — fascinating, intriguing mood (found via Openverse query "artistic interior").


### M-30 — Unique interior, Lloyd Hotel room, Mount Stuart room [11.5]

Contrast: Fascination: three kinds of intriguing room. Subcategory: 11.5 Fascination.

**M-30.1 — #widthdesignheight www.wxdxh.co.kr #unique #interior #designer**

- Source page: https://www.flickr.com/photos/100029768@N02/36174203054
- Direct image URL: https://live.staticflickr.com/4411/36174203054_df3e16b84d_b.jpg
- Local file: images/mood/M-30/M-30-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: simonwilliamsim
- Why it fits: Unusual interior — fascinating, attention-holding mood (found via Openverse query "unique interior").

**M-30.2 — I think the Lloyd Hotel in #Amsterdam have the most interesting rooms in town**

- Source page: https://www.flickr.com/photos/40974007@N00/8788910796
- Direct image URL: https://live.staticflickr.com/2893/8788910796_3f282c5eed_b.jpg
- Local file: images/mood/M-30/M-30-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: bjelkeman
- Why it fits: Interesting room — fascinating, curiosity-arousing mood (found via Openverse query "interesting room").

**M-30.3 — Interesting room decor, Mount Stuart**

- Source page: https://www.flickr.com/photos/11037560@N04/27314557748
- Direct image URL: https://live.staticflickr.com/873/27314557748_5f4fdf6239_b.jpg
- Local file: images/mood/M-30/M-30-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC 2.0
- Licence tag: CC BY-NC 2.0
- Photographer / author: Beth M527
- Why it fits: Interesting room — fascinating, curiosity-arousing mood (found via Openverse query "interesting room").


### M-31 — Unique interior, interesting room, artistic salon [11.5]

Contrast: Fascination: three kinds of intriguing room. Subcategory: 11.5 Fascination.

**M-31.1 — #widthdesignheight www.wxdxh.co.kr #unique #interior #designer**

- Source page: https://www.flickr.com/photos/100029768@N02/36174198774
- Direct image URL: https://live.staticflickr.com/4355/36174198774_7dc6776aec_b.jpg
- Local file: images/mood/M-31/M-31-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: simonwilliamsim
- Why it fits: Unusual interior — fascinating, attention-holding mood (found via Openverse query "unique interior").

**M-31.2 — Interesting Room...**

- Source page: https://www.flickr.com/photos/55043400@N00/142421824
- Direct image URL: https://live.staticflickr.com/53/142421824_36de2b84d5_m.jpg
- Local file: images/mood/M-31/M-31-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: pthread1981
- Why it fits: Interesting room — fascinating, curiosity-arousing mood (found via Openverse query "interesting room").

**M-31.3 — L'ancien salon Corbin (musée de l'Ecole de Nancy)**

- Source page: https://www.flickr.com/photos/72746018@N00/8024807139
- Direct image URL: https://live.staticflickr.com/8317/8024807139_4a92b5e96d_b.jpg
- Local file: images/mood/M-31/M-31-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: dalbera
- Why it fits: Artistic historic salon / living room — fascinating, intriguing mood (found via Openverse query "artistic living room"; FIX 2026-12-03: replaces Platform hall 2 — now a domestic-style living room, a museum salon, not a station hall).


### M-32 — Family living room vs warm living room [11.6]

Contrast: Hominess: family lived-in vs warm. Subcategory: 11.6 Hominess.

**M-32.1 — Swartz Family Living Room**

- Source page: https://www.flickr.com/photos/84516076@N00/3217500424
- Direct image URL: https://live.staticflickr.com/3472/3217500424_b043cb41b7_b.jpg
- Local file: images/mood/M-32/M-32-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Zaskoda
- Why it fits: Family living room — homely, lived-in feel (found via Openverse query "family living room"; FIX 2026-12-03: replaces the deduped M-32.1).

**M-32.2 — The Family Living Room**

- Source page: https://www.flickr.com/photos/51352098@N00/3599018107
- Direct image URL: https://live.staticflickr.com/3348/3599018107_4dd7597d74_b.jpg
- Local file: images/mood/M-32/M-32-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: nerdcoregirl
- Why it fits: Family living room — homely, lived-in feel (found via Openverse query "family living room").

**M-32.3 — Better stay inside in the warm living room**

- Source page: https://www.flickr.com/photos/98786299@N00/51844430955
- Direct image URL: https://live.staticflickr.com/65535/51844430955_98e1589732_b.jpg
- Local file: images/mood/M-32/M-32-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: PeterThoeny
- Why it fits: Warm living room — homely, comfortable feel (found via Openverse query "warm living room").


### M-33 — Family living room with rugs vs warm rainy-day living room [11.6]

Contrast: Hominess: family lived-in vs warm. Subcategory: 11.6 Hominess.

**M-33.1 — Sofa in Living / Family Room**

- Source page: https://www.flickr.com/photos/51876732@N00/331731078
- Direct image URL: https://live.staticflickr.com/140/331731078_8bae0c7fd6_b.jpg
- Local file: images/mood/M-33/M-33-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: reiner.kraft
- Why it fits: Family living room — homely, lived-in feel (found via Openverse query "family living room"; FIX 2026-12-03: replaces the deduped M-33.1).

**M-33.2 — family living room with rugs**

- Source page: https://www.flickr.com/photos/40215657@N03/15343423830
- Direct image URL: https://live.staticflickr.com/3935/15343423830_163685cf74.jpg
- Local file: images/mood/M-33/M-33-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: GoodNCrazy
- Why it fits: Family living room — homely, lived-in feel (found via Openverse query "family living room").

**M-33.3 — Everybody remains in the warm living room on this rainy day**

- Source page: https://www.flickr.com/photos/98786299@N00/52327450242
- Direct image URL: https://live.staticflickr.com/65535/52327450242_24225fc173_b.jpg
- Local file: images/mood/M-33/M-33-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: PeterThoeny
- Why it fits: Warm living room — homely, comfortable feel (found via Openverse query "warm living room").


### M-34 — Family living room vs warm living room [11.6]

Contrast: Hominess: family lived-in vs warm. Subcategory: 11.6 Hominess.

**M-34.1 — The Family Living Room**

- Source page: https://www.flickr.com/photos/51352098@N00/3599813530
- Direct image URL: https://live.staticflickr.com/3394/3599813530_680a8f4cc1_b.jpg
- Local file: images/mood/M-34/M-34-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: nerdcoregirl
- Why it fits: Family living room — homely, lived-in feel (found via Openverse query "family living room").

**M-34.2 — The Garber Family Living Room**

- Source page: https://www.flickr.com/photos/72685908@N00/3090806957
- Direct image URL: https://live.staticflickr.com/3140/3090806957_6ec6a41469_b.jpg
- Local file: images/mood/M-34/M-34-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: jgarber
- Why it fits: Family living room — homely, lived-in feel (found via Openverse query "family living room").

**M-34.3 — A warm living room**

- Source page: https://www.flickr.com/photos/51035609807@N01/23973574027
- Direct image URL: https://live.staticflickr.com/4522/23973574027_9d8ed8d807_b.jpg
- Local file: images/mood/M-34/M-34-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: peripathetic
- Why it fits: Warm living room — homely, comfortable feel (found via Openverse query "warm living room").


### M-35 — Family living room, 1970s family room, warm morning room [11.6]

Contrast: Hominess: three kinds of lived-in warmth. Subcategory: 11.6 Hominess.

**M-35.1 — Family Living Room Seating Explanation**

- Source page: https://www.flickr.com/photos/51352098@N00/3599007379
- Direct image URL: https://live.staticflickr.com/3599/3599007379_3d71b274e0_b.jpg
- Local file: images/mood/M-35/M-35-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: nerdcoregirl
- Why it fits: Family living room — homely, lived-in feel (found via Openverse query "family living room").

**M-35.2 — 1970s family living room**

- Source page: https://www.flickr.com/photos/14902480@N02/2231841699
- Direct image URL: https://live.staticflickr.com/2132/2231841699_263c6453f9_b.jpg
- Local file: images/mood/M-35/M-35-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: joeyanne
- Why it fits: Family living room — homely, lived-in feel (found via Openverse query "family living room").

**M-35.3 — Warm living room, morning**

- Source page: https://www.flickr.com/photos/51035609807@N01/45350440374
- Direct image URL: https://live.staticflickr.com/4816/45350440374_4078519df3_b.jpg
- Local file: images/mood/M-35/M-35-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: peripathetic
- Why it fits: Warm living room — homely, comfortable feel (found via Openverse query "warm living room").


### M-36 — Family living room, fireplace rugby room, dog by cosy chair [11.6]

Contrast: Hominess: lived-in warmth, people and pets. Subcategory: 11.6 Hominess.

**M-36.1 — Garber family living room**

- Source page: https://www.flickr.com/photos/72685908@N00/220286910
- Direct image URL: https://live.staticflickr.com/70/220286910_0a8f8bafa6_b.jpg
- Local file: images/mood/M-36/M-36-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: jgarber
- Why it fits: Family living room — homely, lived-in feel (found via Openverse query "family living room").

**M-36.2 — Live from @highlordadmiral's fireplace warmed living room, #6nations rugby with England vs Scotland. #rugby**

- Source page: https://www.flickr.com/photos/95808812@N00/8438528844
- Direct image URL: https://live.staticflickr.com/8046/8438528844_3bd6f73f00.jpg
- Local file: images/mood/M-36/M-36-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: todoleo
- Why it fits: Warm living room — homely, comfortable feel (found via Openverse query "warm living room").

**M-36.3 — Cute white dog sitting by a cozy chair with a laptop and coffee on the table in a warm living room setting**

- Source page: https://commons.wikimedia.org/w/index.php?curid=196089420
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/0/0e/Cute_white_dog_sitting_by_a_cozy_chair_with_a_laptop_and_coffee_on_the_table_in_a_warm_living_room_setting.jpg
- Local file: images/mood/M-36/M-36-3.jpg
- Source: Openverse (original: Wikimedia Commons)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Shixart1985
- Why it fits: Warm living room — homely, comfortable feel (found via Openverse query "warm living room").


### M-37 — Family living room in Cuba, puppy on blanket, model home kitchen [11.6]

Contrast: Hominess: lived-in warmth. Subcategory: 11.6 Hominess.

**M-37.1 — Visiting Princess relaxes in Cuba family's living room**

- Source page: https://www.flickr.com/photos/49059422@N06/4496352415
- Direct image URL: https://live.staticflickr.com/4013/4496352415_55e8d5fee2_b.jpg
- Local file: images/mood/M-37/M-37-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC 2.0
- Licence tag: CC BY-NC 2.0
- Photographer / author: Male Gringo
- Why it fits: Family living room — homely, lived-in feel (found via Openverse query "family living room").

**M-37.2 — Cute white puppy sits on a cozy blanket in a warm living room surrounded by furniture**

- Source page: https://commons.wikimedia.org/w/index.php?curid=196715610
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/a/a7/Cute_white_puppy_sits_on_a_cozy_blanket_in_a_warm_living_room_surrounded_by_furniture.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
- Local file: images/mood/M-37/M-37-2.jpg
- Source: Openverse (original: Wikimedia Commons)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Shixart1985
- Why it fits: Warm living room — homely, comfortable feel (found via Openverse query "warm living room").

**M-37.3 — Model Home Kitchen**

- Source page: https://www.flickr.com/photos/42353480@N02/5256616720
- Direct image URL: https://live.staticflickr.com/5249/5256616720_682f86b024.jpg
- Local file: images/mood/M-37/M-37-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: SportSuburban
- Why it fits: Homely kitchen — warm, lived-in, hominess (found via Openverse query "homely kitchen").


### M-38 — Cosy fireplace vs open-plan living [11.7]

Contrast: Cosy vs spacious. Subcategory: 11.7 Cosy vs spacious.

**M-38.1 — Cozy Fireplace**

- Source page: https://www.flickr.com/photos/83782921@N00/2054659519
- Direct image URL: https://live.staticflickr.com/2394/2054659519_da9fe52b56_b.jpg
- Local file: images/mood/M-38/M-38-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Andie712b
- Why it fits: Cosy fireplace room — warm, enclosed, cosy mood (found via Openverse query "cozy fireplace").

**M-38.2 — Cozy Fireplace**

- Source page: https://www.flickr.com/photos/52365139@N05/6523469063
- Direct image URL: https://live.staticflickr.com/7029/6523469063_24cdb11c2f_b.jpg
- Local file: images/mood/M-38/M-38-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: dvanzuijlekom
- Why it fits: Cosy fireplace room — warm, enclosed, cosy mood (found via Openverse query "cozy fireplace").

**M-38.3 — Open Plan Living**

- Source page: https://www.flickr.com/photos/89484852@N06/8142630599
- Direct image URL: https://live.staticflickr.com/8323/8142630599_a20c52593a_b.jpg
- Local file: images/mood/M-38/M-38-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: EcoIslandLife
- Why it fits: Open-plan living space — spacious, expansive mood (found via Openverse query "open plan living").


### M-39 — Cosy fireplace and reading nook vs open-plan living [11.7]

Contrast: Cosy vs spacious. Subcategory: 11.7 Cosy vs spacious.

**M-39.1 — Cozy fireplace**

- Source page: https://www.flickr.com/photos/66148700@N00/2447603684
- Direct image URL: https://live.staticflickr.com/3256/2447603684_bab8e1c2eb_b.jpg
- Local file: images/mood/M-39/M-39-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: RodneyRamsey
- Why it fits: Cosy fireplace room — warm, enclosed, cosy mood (found via Openverse query "cozy fireplace").

**M-39.2 — cozy reading nook**

- Source page: https://www.flickr.com/photos/16721510@N00/3383486990
- Direct image URL: https://live.staticflickr.com/3550/3383486990_ec8a3e7461_b.jpg
- Local file: images/mood/M-39/M-39-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC 2.0
- Licence tag: CC BY-NC 2.0
- Photographer / author: Lay-Luh
- Why it fits: Small reading nook — cosy, sheltered mood (found via Openverse query "reading nook").

**M-39.3 — Open-Plan Living Area**

- Source page: https://www.flickr.com/photos/48011145@N00/4928530589
- Direct image URL: https://live.staticflickr.com/4073/4928530589_7d9628fb08_b.jpg
- Local file: images/mood/M-39/M-39-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: Thristian
- Why it fits: Open-plan living space — spacious, expansive mood (found via Openverse query "open plan living").


### M-40 — Cosy cottage fireplace and reading nook vs large living room [11.7]

Contrast: Cosy vs spacious. Subcategory: 11.7 Cosy vs spacious.

**M-40.1 — Premium Cottage - cozy fireplace (seasonal)**

- Source page: https://www.flickr.com/photos/40282795@N05/12064852476
- Direct image URL: https://live.staticflickr.com/7349/12064852476_d7d4cdd6a4_b.jpg
- Local file: images/mood/M-40/M-40-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Witches Falls Cottages
- Why it fits: Cosy fireplace room — warm, enclosed, cosy mood (found via Openverse query "cozy fireplace").

**M-40.2 — Reading Nook**

- Source page: https://www.flickr.com/photos/8107002@N03/3536975013
- Direct image URL: https://live.staticflickr.com/2264/3536975013_3eb3256f29_b.jpg
- Local file: images/mood/M-40/M-40-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: superkimbo
- Why it fits: Small reading nook — cosy, sheltered mood (found via Openverse query "reading nook").

**M-40.3 — Large Living Room of Shilin Official Residence 03 20250723**

- Source page: https://commons.wikimedia.org/w/index.php?curid=170581318
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/d/d8/Large_Living_Room_of_Shilin_Official_Residence_03_20250723.jpg
- Local file: images/mood/M-40/M-40-3.jpg
- Source: Openverse (original: Wikimedia Commons)
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: 阿道
- Why it fits: Large living room — spacious, expansive mood (found via Openverse query "large living room").


### M-41 — Cosy fireplace and reading nook vs large living room [11.7]

Contrast: Cosy vs spacious. Subcategory: 11.7 Cosy vs spacious.

**M-41.1 — Feeling frigid? Would an oceanfront home with a cozy fireplace, warm up your life? There are 35 for sale to choose from on Hilton Head Island. #HHI #hiltonhead #SC #RealEstate #luxury #BeeAtBeach**

- Source page: https://www.flickr.com/photos/27577455@N05/33092009930
- Direct image URL: https://live.staticflickr.com/2874/33092009930_cf55b926a1_b.jpg
- Local file: images/mood/M-41/M-41-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: LowcountryLori
- Why it fits: Cosy fireplace room — warm, enclosed, cosy mood (found via Openverse query "cozy fireplace").

**M-41.2 — Reading nook 2013.01.16**

- Source page: https://www.flickr.com/photos/55704252@N07/8397116928
- Direct image URL: https://live.staticflickr.com/8466/8397116928_3c5f827aef_b.jpg
- Local file: images/mood/M-41/M-41-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: artbybernadette
- Why it fits: Small reading nook — cosy, sheltered mood (found via Openverse query "reading nook").

**M-41.3 — Large Living Room of Shilin Official Residence 01 20250723**

- Source page: https://commons.wikimedia.org/w/index.php?curid=170581190
- Direct image URL: https://upload.wikimedia.org/wikipedia/commons/8/84/Large_Living_Room_of_Shilin_Official_Residence_01_20250723.jpg
- Local file: images/mood/M-41/M-41-3.jpg
- Source: Openverse (original: Wikimedia Commons)
- Licence: CC BY-SA 4.0
- Licence tag: CC BY-SA 4.0
- Photographer / author: 阿道
- Why it fits: Large living room — spacious, expansive mood (found via Openverse query "large living room").


### M-42 — Toasty toes by the fire and office nook vs large living room [11.7]

Contrast: Cosy vs spacious. Subcategory: 11.7 Cosy vs spacious.

**M-42.1 — Toasty toes by the fire. #cozy #fireplace #seattle #socks #books #huckfinn #EvergreyChallenge**

- Source page: https://www.flickr.com/photos/12640453@N06/27089249239
- Direct image URL: https://live.staticflickr.com/4565/27089249239_66994b6cc8_b.jpg
- Local file: images/mood/M-42/M-42-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: PhoenixREGuy
- Why it fits: Cosy fireplace room — warm, enclosed, cosy mood (found via Openverse query "cozy fireplace").

**M-42.2 — Office reading nook**

- Source page: https://www.flickr.com/photos/17416832@N00/2945581609
- Direct image URL: https://live.staticflickr.com/3053/2945581609_00d921fa85.jpg
- Local file: images/mood/M-42/M-42-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: emmajanehw
- Why it fits: Small reading nook — cosy, sheltered mood (found via Openverse query "reading nook").

**M-42.3 — Large Living Room**

- Source page: https://www.flickr.com/photos/76794992@N00/4369502790
- Direct image URL: https://live.staticflickr.com/4048/4369502790_8a0f6688aa_b.jpg
- Local file: images/mood/M-42/M-42-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: blondie4
- Why it fits: Large living room — spacious, expansive mood (found via Openverse query "large living room").


### M-43 — Cosy Dublin fireplace and log cabin vs large living room seen from above [11.7]

Contrast: Cosy vs spacious. Subcategory: 11.7 Cosy vs spacious.

**M-43.1 — cozy fireplace, Dublin**

- Source page: https://www.flickr.com/photos/83983012@N00/8209160432
- Direct image URL: https://live.staticflickr.com/8347/8209160432_248a0c8e20_b.jpg
- Local file: images/mood/M-43/M-43-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: *floydgal*
- Why it fits: Cosy fireplace room — warm, enclosed, cosy mood (found via Openverse query "cozy fireplace").

**M-43.2 — Proenneke cabin interior**

- Source page: https://www.flickr.com/photos/93799642@N07/27366884419
- Direct image URL: https://live.staticflickr.com/4589/27366884419_535d8edbed_b.jpg
- Local file: images/mood/M-43/M-43-2.jpg
- Source: Openverse (original: Flickr)
- Licence: Public Domain Mark 1.0
- Licence tag: Public Domain Mark 1.0
- Photographer / author: LakeClarkNPS
- Why it fits: Cabin interior — cosy, warm, enclosed mood (found via Openverse query "cabin interior").

**M-43.3 — Looking down into the large living room**

- Source page: https://www.flickr.com/photos/14966804@N03/3829858275
- Direct image URL: https://live.staticflickr.com/2475/3829858275_dbb4a29c8c.jpg
- Local file: images/mood/M-43/M-43-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: dionhinchcliffe
- Why it fits: Large living room — spacious, expansive mood (found via Openverse query "large living room").


### M-44 — Cabin interior and wooden cabin vs large living room [11.7]

Contrast: Cosy vs spacious. Subcategory: 11.7 Cosy vs spacious.

**M-44.1 — Cabin Interior**

- Source page: https://www.flickr.com/photos/28745163@N00/277072770
- Direct image URL: https://live.staticflickr.com/106/277072770_889020c8ee_b.jpg
- Local file: images/mood/M-44/M-44-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: diongillard
- Why it fits: Cabin interior — cosy, warm, enclosed mood (found via Openverse query "cabin interior").

**M-44.2 — Wooden cabin**

- Source page: https://www.flickr.com/photos/135371437@N04/21753811116
- Direct image URL: https://live.staticflickr.com/5827/21753811116_ee36a6c2e5_b.jpg
- Local file: images/mood/M-44/M-44-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC0 1.0
- Licence tag: CC0 1.0
- Photographer / author: StockyPics
- Why it fits: Wooden cabin interior — cosy, warm mood (found via Openverse query "wooden cabin").

**M-44.3 — View of large living room**

- Source page: https://www.flickr.com/photos/23994900@N02/52375289125
- Direct image URL: https://live.staticflickr.com/65535/52375289125_5710d208aa_b.jpg
- Local file: images/mood/M-44/M-44-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: LakeMartinVoice
- Why it fits: Large living room — spacious, expansive mood (found via Openverse query "large living room").


### M-45 — Elegant living room and hotel lobby vs simple interior [11.8]

Contrast: Luxurious vs simple. Subcategory: 11.8 Luxurious vs simple.

**M-45.1 — Traditional Elegant Living Room with Bay Window Treatment**

- Source page: https://www.flickr.com/photos/9243453@N02/3441836941
- Direct image URL: https://live.staticflickr.com/3340/3441836941_e6e1a83d79_b.jpg
- Local file: images/mood/M-45/M-45-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: DesignFolly.com
- Why it fits: Elegant living room — luxurious, refined mood (found via Openverse query "elegant living room").

**M-45.2 — Hotel Lobby**

- Source page: https://www.flickr.com/photos/92624134@N00/248537344
- Direct image URL: https://live.staticflickr.com/98/248537344_6845be0b5f_b.jpg
- Local file: images/mood/M-45/M-45-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: Roland Alder
- Why it fits: Hotel lobby — luxurious, grand mood (found via Openverse query "hotel lobby").

**M-45.3 — Simple Interior**

- Source page: https://www.flickr.com/photos/40775084@N05/9171859152
- Direct image URL: https://live.staticflickr.com/7289/9171859152_a00f7b40db_b.jpg
- Local file: images/mood/M-45/M-45-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC 2.0
- Licence tag: CC BY-NC 2.0
- Photographer / author: Kool Cats Photography over 14 Million Views
- Why it fits: Simple plain interior — simple, unadorned mood (found via Openverse query "simple interior").


### M-46 — Luxurious ceiling and Raffles lobby vs simple interior [11.8]

Contrast: Luxurious vs simple. Subcategory: 11.8 Luxurious vs simple.

**M-46.1 — Luxurious-Gypsum-Ceiling-and-Crystal-Pendant-Lights-Decoration-for-Elegant-Living-Room-Ideas.jpg**

- Source page: https://www.flickr.com/photos/40129895@N03/40623105682
- Direct image URL: https://live.staticflickr.com/4753/40623105682_f84d619dff_b.jpg
- Local file: images/mood/M-46/M-46-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: nhadatvideo
- Why it fits: Elegant living room — luxurious, refined mood (found via Openverse query "elegant living room").

**M-46.2 — Raffles Hotel lobby**

- Source page: https://www.flickr.com/photos/35409814@N00/2842716380
- Direct image URL: https://live.staticflickr.com/3283/2842716380_56cf8db3f3_b.jpg
- Local file: images/mood/M-46/M-46-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC 2.0
- Licence tag: CC BY-NC 2.0
- Photographer / author: Lawrence OP
- Why it fits: Hotel lobby — luxurious, grand mood (found via Openverse query "hotel lobby").

**M-46.3 — Simple Interior**

- Source page: https://www.flickr.com/photos/92481623@N00/31798396163
- Direct image URL: https://live.staticflickr.com/299/31798396163_cbcb61e573_b.jpg
- Local file: images/mood/M-46/M-46-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC 2.0
- Licence tag: CC BY-NC 2.0
- Photographer / author: williamnyk
- Why it fits: Simple plain interior — simple, unadorned mood (found via Openverse query "simple interior").


### M-47 — Elegant living room and Raffles lobby vs plain living room [11.8]

Contrast: Luxurious vs simple. Subcategory: 11.8 Luxurious vs simple.

**M-47.1 — Elegant Living Room Decorating Ideas**

- Source page: https://www.flickr.com/photos/187837216@N04/49862553952
- Direct image URL: https://live.staticflickr.com/65535/49862553952_aaa2cb3c39_b.jpg
- Local file: images/mood/M-47/M-47-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: flooringclarity
- Why it fits: Elegant living room — luxurious, refined mood (found via Openverse query "elegant living room").

**M-47.2 — Raffles Hotel Lobby**

- Source page: https://www.flickr.com/photos/25509772@N00/12969922123
- Direct image URL: https://live.staticflickr.com/2018/12969922123_1abf57a656_b.jpg
- Local file: images/mood/M-47/M-47-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: Eustaquio Santimano
- Why it fits: Hotel lobby — luxurious, grand mood (found via Openverse query "hotel lobby").

**M-47.3 — My living room**

- Source page: https://www.flickr.com/photos/96076734@N00/411733927
- Direct image URL: https://live.staticflickr.com/173/411733927_ab146ee18f.jpg
- Local file: images/mood/M-47/M-47-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: Qu1m
- Why it fits: Minimal living room — simple, pared-back mood (found via Openverse query "minimal living room").


### M-48 — Hotel lobbies vs plain living room [11.8]

Contrast: Luxurious vs simple. Subcategory: 11.8 Luxurious vs simple.

**M-48.1 — Hotel Lobby**

- Source page: https://www.flickr.com/photos/33944755@N06/3161799388
- Direct image URL: https://live.staticflickr.com/3128/3161799388_f858bf7eb1_b.jpg
- Local file: images/mood/M-48/M-48-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: Mister.Marken
- Why it fits: Hotel lobby — luxurious, grand mood (found via Openverse query "hotel lobby").

**M-48.2 — Hotel lobby**

- Source page: https://www.flickr.com/photos/12836528@N00/13634874233
- Direct image URL: https://live.staticflickr.com/2935/13634874233_7891102839_b.jpg
- Local file: images/mood/M-48/M-48-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: kevin dooley
- Why it fits: Hotel lobby — luxurious, grand mood (found via Openverse query "hotel lobby").

**M-48.3 — Living Room 2**

- Source page: https://www.flickr.com/photos/49169223@N00/2099364614
- Direct image URL: https://live.staticflickr.com/2175/2099364614_59d8ec22d5_b.jpg
- Local file: images/mood/M-48/M-48-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: daryl_mitchell
- Why it fits: Minimal living room — simple, pared-back mood (found via Openverse query "minimal living room").


### M-49 — Koryo hotel lobby and luxurious interior vs plain bedroom [11.8]

Contrast: Luxurious vs simple. Subcategory: 11.8 Luxurious vs simple.

**M-49.1 — Koryo Hotel Lobby. Pyongyang, North Korea.**

- Source page: https://www.flickr.com/photos/82992618@N00/2603179299
- Direct image URL: https://live.staticflickr.com/3176/2603179299_b70ed1f4dd_b.jpg
- Local file: images/mood/M-49/M-49-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: (stephan)
- Why it fits: Hotel lobby — luxurious, grand mood (found via Openverse query "hotel lobby").

**M-49.2 — luxurious interior**

- Source page: https://www.flickr.com/photos/41057838@N00/3464370893
- Direct image URL: https://live.staticflickr.com/3563/3464370893_1d6f0450c5_b.jpg
- Local file: images/mood/M-49/M-49-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY 2.0
- Licence tag: CC BY 2.0
- Photographer / author: i eated a cookie
- Why it fits: Luxury interior — opulent, luxurious mood (found via Openverse query "luxury interior").

**M-49.3 — My plain bedroom**

- Source page: https://www.flickr.com/photos/38393009@N00/169848282
- Direct image URL: https://live.staticflickr.com/75/169848282_faf4fee0f7.jpg
- Local file: images/mood/M-49/M-49-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: Speedy314
- Why it fits: Plain bedroom — simple, unadorned mood (found via Openverse query "plain bedroom").


### M-50 — Historic hotel lobbies vs plain bedroom [11.8]

Contrast: Luxurious vs simple. Subcategory: 11.8 Luxurious vs simple.

**M-50.1 — Hermitage Hotel - Lobby Area - Interior - Nashville, Tennessee**

- Source page: https://www.flickr.com/photos/7156765@N05/3459893002
- Direct image URL: https://live.staticflickr.com/3552/3459893002_210f6d06ac.jpg
- Local file: images/mood/M-50/M-50-1.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: Onasill - Bill Badzo - 149 Million Views - Thank Y
- Why it fits: Hotel lobby — luxurious, grand mood (found via Openverse query "hotel lobby").

**M-50.2 — Brown Palace Hotel - Denver Colorado - Brown Palace Hotel - Lobby - Check In Desk - Historic - Built 1892**

- Source page: https://www.flickr.com/photos/7156765@N05/4728458049
- Direct image URL: https://live.staticflickr.com/65535/4728458049_799b9fa412.jpg
- Local file: images/mood/M-50/M-50-2.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-NC-SA 2.0
- Licence tag: CC BY-NC-SA 2.0
- Photographer / author: Onasill - Bill Badzo - OFF- VACATION
- Why it fits: Hotel lobby — luxurious, grand mood (found via Openverse query "hotel lobby").

**M-50.3 — Plain Bedroom**

- Source page: https://www.flickr.com/photos/89165847@N00/53935025259
- Direct image URL: https://live.staticflickr.com/65535/53935025259_af8039c1b0_b.jpg
- Local file: images/mood/M-50/M-50-3.jpg
- Source: Openverse (original: Flickr)
- Licence: CC BY-SA 2.0
- Licence tag: CC BY-SA 2.0
- Photographer / author: mikecogh
- Why it fits: Plain bedroom — simple, unadorned mood (found via Openverse query "plain bedroom").

