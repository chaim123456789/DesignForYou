# Prompt 5 FIX — Decor (06-Decor-50-sets.md) — Report

Date: 2026-12-03. Research Agent, READ ONLY. No posting, messaging, or uploads. Nothing deleted.

## Confirmation

- **Decor still has 50 sets (D-01 to D-50) / 100 images.** Total image count unchanged.
- Sources unchanged in count: Openverse 42, Pexels 35, Wikimedia Commons 23 (all 5 dedupe replacements are Pexels-for-Pexels).
- File edited in place: `06-Decor-50-sets.md`. Downloads in `images/decor/<SET-ID>/` (50 folders, 2 files each).

## Counts

- **Downloaded: 100 / 100**
- **Replaced (dedupe): 5**
- **Replaced (dead link): 0** — see below; 2 direct URLs were corrected, same photos kept.
- **Failed: 0**

## 1. Dedupe replacements (5, all 1-for-1, new verified Pexels, same subcategory)

Each old URL is kept by an earlier category (order: Colours, Lighting, Layout, Walls, Furniture, Decor, Mood), so Decor's copy was replaced. Every new URL was checked against all 7 per-category files — none was used anywhere in the library before. Photographer + "License: Free" + description come from the Pexels search result for that photo page; each new direct URL was HEAD-verified 200.

| Set | Subcategory (side replaced) | Old (removed from Decor) | New |
|---|---|---|---|
| D-29A | 17.4 decor/accessories — cushions/pillows side | Throw Pillows on a Couch — Terry Magallanes — https://www.pexels.com/photo/throw-pillows-on-a-couch-6721079/ (kept in Colours C-45) | **Throw Pillows and a Fur Blanket on a Couch — Luke de Moura — https://www.pexels.com/photo/throw-pillows-and-a-fur-blanket-on-a-couch-14188395/** — "Warm and inviting living room … featuring a sofa with fur throws and decorative pillows." Still cushions/pillows as the main decor, vs the plain sofa in D-29B. |
| D-35A | 17.5 sense of place — Moroccan side | Luxurious Traditional Moroccan Living Room Interior — Yassine Oukhadjou — https://www.pexels.com/photo/luxurious-traditional-moroccan-living-room-interior-36218794/ (kept in Colours C-10) | **Modern Oriental Interior Design — Maria Orlova — https://www.pexels.com/photo/modern-oriental-interior-design-4906453/** — "Spacious Moroccan living room featuring oriental chandelier and patterned tiles." Still Moroccan, vs Japanese D-35B. |
| D-41A | 17.5 sense of place — minimalist side | Minimalist Beige Living Room with Flowers — Letícia Alvares — https://www.pexels.com/photo/minimalist-beige-living-room-with-flowers-32922278/ (kept in Colours C-15) | **Sofa in a Minimalist Living Room — Muharrem Alper — https://www.pexels.com/photo/sofa-in-a-minimalist-living-room-15571770/** — "Stylish minimalist living room featuring a beige sofa, arched windows, and modern decor." Still minimal, vs bohemian D-41B. (First candidate, Letícia Alvares 32922275, was rejected — already used in Colours.) |
| D-47A | 17.6 pattern/motif — patterned rug side | Sofa and armchairs in modern room — Max Vakhtbovych — https://www.pexels.com/photo/sofa-and-armchairs-in-modern-room-6758357/ (kept in Colours C-23) | **A Blue Sofa with Cushions — Max Vakhtbovych — https://www.pexels.com/photo/a-blue-sofa-with-cushions-8135269/** — "Stylish blue sofa with cushions on patterned carpet." Still a patterned rug/carpet under the seating, vs bare-floor D-47B. |
| D-50B | 17.6 pattern/motif — colourful pattern side | Gray Couch with White Accent Beside White Wall — Ksenia Chernaya — https://www.pexels.com/photo/gray-couch-with-white-accent-beside-white-wall-3965509/ (kept in Walls W-18) | **Close Up of Carpet — Polina — https://www.pexels.com/photo/close-up-of-carpet-6786954/** — "Close-up view of a colorful geometric fabric pattern with rich textures." Still a bright multicolour pattern, vs monochrome D-50A. |

## 2. Direct URLs + downloads

- **Direct image URL added/completed for all 100 images** (was 68; 32 Pexels URLs were "via Free download"). 0 "Via 'Free download'" lines remain.
- Pexels direct URLs use `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1`, except the 2 cases below. D-19A and D-42A keep their original direct URLs (verified by opening the photo page in the original pass).
- **HEAD-check:** every direct URL HEAD-checked (curl -I, 15 s timeout, 1 retry). First pass with plain curl: 61 × 200, 37 × 429 (all `live.staticflickr.com`), 2 × 404 (Pexels). The 429s were a User-Agent artefact — re-checked with a browser User-Agent, all 37 returned 200. Final: **100 × 200, 0 dead.**
- **Dead-link corrections (same photo kept, URL fixed — NOT image replacements):**
  - D-28B (Small Table with Candles…, Ansar Muhammad, 23916828): generic `pexels-photo-23916828.jpeg` 404s. Exact URL taken from the photo page (Images footnote): `https://images.pexels.com/photos/23916828/pexels-photo-23916828/free-photo-of-small-table-with-candles-standing-between-sofas-in-living-room.png?auto=compress&w=1260&h=750&dpr=1` — HEAD 200, image/png.
  - D-29B (Gray Couch Beside Window, Life Of Pix, 2459): generic `pexels-photo-2459.jpeg` 404s. Exact URL taken from the photo page: `https://images.pexels.com/photos/2459/stairs-home-loft-lifestyle.jpg?auto=compress&w=1260&h=750&dpr=1` — HEAD 200, image/jpeg.
- **Downloads:** all 100 binaries downloaded to `images/decor/<SET-ID>/` as `<SET-ID>-<A|B>.<ext>` (extension from content-type: 97 × .jpg, 2 × .png — D-28B, D-50A — 1 × .webp — D-44B). Total ~224 MB. Every file verified with `file` (image magic) and re-checked with PIL: all 100 open as valid images, smallest max-dimension 500 px, median 1024 px. No thumbnails, no corrupt files, no non-images.
- **Correction caught in verification:** the first download of D-35A saved the OLD photo, because the rewrite initially kept D-35A's pre-existing direct URL (36218794) while its source page had been replaced. Caught by grep, fixed: D-35A now points to the new 4906453 direct URL (HEAD 200) and the file was re-downloaded (JPEG 500×750, portrait — matches the source photo's 2:3 aspect). No other replacement was affected (the other four had no pre-existing direct URL).

## 3. Licence tagging

Every entry now has a `Licence tag:` line (100/100). Counts:

| Licence tag | Count |
|---|---|
| Pexels | 35 |
| CC BY 2.0 | 11 |
| CC BY-NC-ND 2.0 | 11 |
| Public domain | 11 |
| CC BY-NC-SA 2.0 | 9 |
| CC0 1.0 | 8 |
| CC BY-SA 4.0 | 5 |
| CC BY-NC 2.0 | 3 |
| CC BY-SA 3.0 | 3 |
| CC BY 3.0 | 1 |
| CC BY 4.0 | 1 |
| Public Domain Mark 1.0 | 1 |
| CC BY-SA 2.0 | 1 |
| **Total** | **100** |

- "CC0" entries whose licence line cites `creativecommons.org/publicdomain/zero/1.0/` are tagged **CC0 1.0**.
- ⚠️ **BY-NC / BY-NC-ND flagged — 23 images, NOT for commercial publishing:** D-01A, D-02A, D-03A, D-03B, D-06A, D-07A, D-08A, D-10A, D-12A, D-15B, D-16B, D-17A, D-18B, D-21B, D-22B, D-23A, D-25A, D-30A, D-31B, D-39A, D-39B, D-40A, D-46B (11 × CC BY-NC-ND 2.0, 9 × CC BY-NC-SA 2.0, 3 × CC BY-NC 2.0). Anyone reusing these must follow the non-commercial / no-derivatives terms.

## 4. Unsplash

- **Unsplash added: 0. Unsplash NOT FOUND — blocked.**
- Single attempt as instructed: `curl` to `https://unsplash.com/s/photos/minimalist-living-room` (browser User-Agent) returned **307, body "Authorization required"**. No Unsplash photo pages, photographers, or URLs were found or invented; nothing was inserted into the 50 sets and the 100-image count is unchanged. A live-browser pass is still the only route to Unsplash images for Decor.

## Files changed / created

- Edited in place: `06-Decor-50-sets.md` (50 sets, 100 images, 100 direct URLs, 100 licence tags; FIX note added to header; Method/Gaps updated).
- Created: `images/decor/D-01/` … `images/decor/D-50/` — 100 image binaries.
- Created: this report, `_FIX-Decor-report.md`.
- No other files touched; nothing deleted.
