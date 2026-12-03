# Prompt 5 FIX — Mood (07-Mood-50-sets.md) — Report

**Date:** 2026-12-03. **Worker:** Prompt 5 FIX worker, Mood only. **Research Agent, READ ONLY** — no posts, messages or uploads were made. Nothing was deleted.

**File edited in place:** `07-Mood-50-sets.md`
**Downloads:** `images/mood/<SET-ID>/` (50 folders, 3 files each)

## Confirmation

- **Sets: 50 / 50** (`### M-01` … `### M-50`, verified by grep)
- **Images: 150 / 150** (150 "Direct image URL:" lines, 150 "Licence tag:" lines, 150 "Local file:" lines, 150 unique source pages, 150 unique direct URLs)
- **Total image count unchanged** — every replacement below was 1-for-1.

## 1. Dedupe replacements (4)

An earlier category keeps the first use; order is Colours, Lighting, Layout, Walls, Furniture, Decor, Mood. Verified against `_FIX-dedupe-map.json` and by grepping all 7 per-category files. After the fix, **Mood ∩ other categories = empty** (no Mood source page appears in any other category file).

| Set | Old (removed from Mood) | New (CC BY 2.0, Openverse, same subcategory) |
|---|---|---|
| **M-08.3** [11.2 Calm vs energising — colourful/energising pole] | Gray Teal Lime Blue Living Room — https://www.flickr.com/photos/60849758@N05/14045945657 — CC BY 2.0 — HAUS By Emily May — kept in Furniture F-12 | Gray Teal Lime Blue Living Room — https://www.flickr.com/photos/60849758@N05/14230243382 — Direct: https://live.staticflickr.com/5513/14230243382_8d4de33095_b.jpg — CC BY 2.0 — HAUS By Emily May. Same photographer/series, a different photo, same title/subject — clearly a colourful teal/lime living room. |
| **M-13.3** [11.2 — bright/energising pole] | Peggy's Zen living room makeover… — https://www.flickr.com/photos/71401718@N00/465852851 — CC BY 2.0 — Wonderlane — kept in Lighting L-14 | The living room sofa, brightly colored pillows, table, lamps, and art, staged Craftsman house, U District, Seattle, Washington, USA — https://www.flickr.com/photos/71401718@N00/5027516478 — Direct: https://live.staticflickr.com/4103/5027516478_4df939c735_b.jpg — CC BY 2.0 — Wonderlane. Bright, vivid staged living room. |
| **M-32.1** [11.6 Hominess — family living room] | Family / Living Room with Panorama Window — https://www.flickr.com/photos/51876732@N00/331728294 — CC BY 2.0 — reiner.kraft — kept in Furniture F-39 | Swartz Family Living Room — https://www.flickr.com/photos/84516076@N00/3217500424 — Direct: https://live.staticflickr.com/3472/3217500424_b043cb41b7_b.jpg — CC BY 2.0 — Zaskoda. Title explicitly "Family Living Room". |
| **M-33.1** [11.6 Hominess — family living room] | 5-Family Living Room — https://www.flickr.com/photos/62274237@N06/5663134589 — CC BY 2.0 — cmun_Project — kept in Furniture F-27 | Sofa in Living / Family Room — https://www.flickr.com/photos/51876732@N00/331731078 — Direct: https://live.staticflickr.com/140/331731078_8bae0c7fd6_b.jpg — CC BY 2.0 — reiner.kraft. Explicitly a living/family room. |

All 4 replacements: same subcategory, same licence type **CC BY 2.0**, via Openverse API (`https://api.openverse.org/v1/images/?q=…&license=by&page_size=20`). Note: Openverse anonymous requests cap `page_size` at 20 — larger values return HTTP 401, which is what the first attempt hit. Each replacement was checked not to be used anywhere else in the library (all 7 files grepped).

## 2. Weak sets — 11.5 Fascination, train-station halls (4 replacements)

All 4 non-domestic hall images were replaced with **domestic** living-room / salon images. No train-station / platform hall remains in 11.5 (remaining mentions of "São Bento" / "Platform hall" in the file are only in the explanatory FIX notes, not as images).

| Set | Old (removed) | New (domestic, Openverse) | Licence change |
|---|---|---|---|
| **M-27.1** | A Glimpse into São Bento Train Station's Artistic Interior — Wikimedia Commons, curid 191808181 — CC BY 4.0 — Michael Gaylard | An artist's living room, fireplace, pink wall, Our Lady of Guadalupe, stained glass candle holders… Seattle, USA — https://www.flickr.com/photos/71401718@N00/6470002329 — Direct: https://live.staticflickr.com/7014/6470002329_7af5be591e_b.jpg — Wonderlane — query "artistic living room". An artist's domestic living room, genuinely art-filled/fascinating. | **CC BY 4.0 → CC BY 2.0** |
| **M-27.2** | Platform hall with architectural and artistic interiors 1 — Wikimedia Commons, curid 138280635 — CC BY-SA 4.0 — Osazemen | Eclectic Living Room — https://www.flickr.com/photos/8260474@N07/5956188377 — Direct: https://live.staticflickr.com/6021/5956188377_22f0d7f8b1_b.jpg — flossyflotsam — query "eclectic living room". Eclectic domestic living room. | **CC BY-SA 4.0 → CC BY 2.0** |
| **M-28.1** | Platform hall with architectural and artistic interiors 4 — Wikimedia Commons, curid 138280637 — CC BY-SA 4.0 — Osazemen | Unique Living Room Furniture And Wall Design Ideas — https://www.flickr.com/photos/187837216@N04/49862244081 — Direct: https://live.staticflickr.com/65535/49862244081_c145d35b99_b.jpg — flooringclarity — query "unique living room". Unusual domestic living room. | **CC BY-SA 4.0 → CC BY 2.0** |
| **M-31.3** | Platform hall with architectural and artistic interiors 2 — Wikimedia Commons, curid 138280636 — CC BY-SA 4.0 — Osazemen | L'ancien salon Corbin (musée de l'Ecole de Nancy) — https://www.flickr.com/photos/72746018@N00/8024807139 — Direct: https://live.staticflickr.com/8317/8024807139_4a92b5e96d_b.jpg — dalbera — query "artistic living room". An artistic historic salon / living room — a domestic-style room, not a station hall. Caveat: it is a museum salon, not a lived-in home room; flagged honestly here. | **CC BY-SA 4.0 → CC BY 2.0** |

No 11.5 set was marked NOT FOUND — a verified fascinating domestic image was found for each of the 4.

Set headings updated: M-27 "Artistic / eclectic domestic living rooms vs interesting room", M-28 "Unique domestic living room vs unique interior and interesting room", M-31 "Unique interior, interesting room, artistic salon".

## 3. Direct URLs — HEAD check + download

### HEAD check (curl -I, timeout 15s)
- First pass, 20 parallel workers: **136 Flickr direct URLs returned HTTP 429, 14 Wikimedia URLs returned HTTP 200**. The 429s were rate-limiting from the burst, not dead links — a single Flickr URL retried after a ~20 s wait returned the image, and a second request 5 s later returned 403, confirming per-IP burst throttling on `live.staticflickr.com` (via CloudFront). Flickr source pages were already known to be HTTP 403.
- Authoritative check was therefore the sequential GET download below (one request at a time, 3 s pacing on Flickr, up to 3 attempts with backoff). No URL was replaced on HEAD evidence alone.

### Download
- **Downloaded: 150 / 150**
- **Replaced (during download, dead/404/non-image): 0** — no further replacement was needed; every direct URL in the fixed file downloaded on the first pass.
- **Failed: 0**
- Location: `images/mood/M-01/` … `images/mood/M-50/`, named `M-XX-1.jpg` / `M-XX-2.jpg` / `M-XX-3.jpg` (extension from content-type; all 150 are `.jpg`).
- Verification: `file` on all 150 files — all are JPEG image data, none non-image, none under 1 KB, no `.tmp` files left. 50 folders × 3 files. Total size **102 MB (106,219,947 bytes)**.
- Every entry in `07-Mood-50-sets.md` now carries a `- Local file: images/mood/M-XX/M-XX-Y.jpg` line (150 lines).
- Per-URL download log (entry, URL, local path, status, HTTP code, content-type): `/tmp/mood_download_log.tsv` (ephemeral; summary is in this report).

## 4. Licence tagging

Every entry now has `- Licence tag: <canonical>` (150 lines). Counts by tag (exact version where known):

| Licence tag | Count |
|---|---|
| CC BY 2.0 | 53 |
| CC BY-NC-SA 2.0 | 38 |
| CC BY-SA 2.0 | 27 |
| CC BY-NC 2.0 | 13 |
| Public Domain Mark 1.0 | 10 |
| CC BY-SA 4.0 | 5 |
| CC0 1.0 | 3 |
| CC BY-SA 3.0 | 1 |
| **Total** | **150** |

- **BY-NC total (flagged, NOT deleted): 51 of 150** — CC BY-NC 2.0: 13 + CC BY-NC-SA 2.0: 38. Same 51 as before the fix. These must not be used commercially (paid/published app or course) — see the licence notes in the main file.
- Change vs original counts: CC BY 2.0 49 → 53, CC BY-SA 4.0 8 → 5, CC BY 4.0 1 → 0 — all from the 8 replacements above (the 4 dedupe replacements were BY 2.0 → BY 2.0; the 4 × 11.5 replacements were BY 4.0 / BY-SA 4.0 → BY 2.0). All other counts unchanged.

## 5. Unsplash — tried once

- `unsplash.com/s/photos/living-room` returned HTTP 307; `unsplash.com/napi/search/photos?query=living%20room&per_page=5` returned **HTTP 200** (84 KB, 10,611 total results) — so Unsplash was **not** blocked this time, unlike the earlier 403.
- **Unsplash added to the sets: 0.** Supplementary only, as instructed — nothing was inserted into the 50 sets and the 150 count is unchanged. The 10 found below are listed separately, **not downloaded, not verified on their photo pages, and not to be used without a live-browser photo-page check first**:
  1. `shT_LaGUmYI` — "a living room filled with furniture and a flat screen tv" — Yevhenii Deshko (@edeshko) — https://unsplash.com/photos/shT_LaGUmYI — raw URL is a `plus.unsplash.com` **premium** photo.
  2. `OtXADkUh3-I` — "a living room filled with furniture and a large window" — Minh Pham (@minhphamdesign) — https://unsplash.com/photos/OtXADkUh3-I
  3. `2cfj0Y5ch00` — "Modern living room with natural light and wooden accents" — Puscas Adryan (@adryan_studio) — https://unsplash.com/photos/2cfj0Y5ch00
  4. `c0JoR_-2x3E` — "a living room filled with furniture and a mirror" — Spacejoy (@spacejoy) — https://unsplash.com/photos/c0JoR_-2x3E
  5. `QQR4nyuC-vU` — "Room with plants on a wooden floor in empty white room. 3D rendering" — Getty Images (@gettyimages) — https://unsplash.com/photos/QQR4nyuC-vU — a 3D render, and Getty-sourced; do not use without checking.
  6. `E0pZm6b2z7A` — "Cozy living room with plush sofa and wooden chest" — Clay Banks (@claybanks) — https://unsplash.com/photos/E0pZm6b2z7A
  7. `IH7wPsjwomc` — "green plant on white ceramic pot" — Spacejoy (@spacejoy) — https://unsplash.com/photos/IH7wPsjwomc
  8. `umAXneH4GhA` — "living room with tan leather sectional sofa" — Spacejoy (@spacejoy) — https://unsplash.com/photos/umAXneH4GhA
  9. `nmKPgfIUYtM` — "a living room filled with furniture and a flat screen tv" — Yevhenii Deshko (@edeshko) — https://unsplash.com/photos/nmKPgfIUYtM — raw URL is a `plus.unsplash.com` **premium** photo.
  10. `A9DmoCgM5iw` — "Modern living room with large windows overlooking trees" — Clay Banks (@claybanks) — https://unsplash.com/photos/A9DmoCgM5iw
- Caveats: 2 of the 10 are Unsplash+ premium (`plus.unsplash.com`), 1 is a Getty Images 3D render. Licence was not individually confirmed on each photo page (Unsplash search pages redirect 307 in this environment). Treat as candidates only.

## 6. Other notes / limits

- Cross-file duplicates still exist in the library as a whole (8 Pexels URLs appearing twice, all in Colours/Lighting/Layout/Walls/Decor) — **none of them involve Mood**; they belong to the other categories' FIX workers, so they were left untouched.
- Contrast was judged from Openverse titles + search queries, as in the original file — images were not visually inspected per image. Eyeball before quiz use, as the original file already says.
- A "FIX 2026-12-03 (Mood only)" note was added to the header of `07-Mood-50-sets.md`, and the 11.5 gap caveat was updated to record the fix.
