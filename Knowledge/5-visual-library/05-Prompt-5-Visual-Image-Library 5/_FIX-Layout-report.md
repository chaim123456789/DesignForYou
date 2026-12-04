# Prompt 5 FIX — Layout report (2026-12-03)

**Worker:** Prompt 5 FIX worker, Layout only. Research Agent, READ ONLY — nothing posted, messaged or uploaded. Only local file edits + downloads.
**File edited in place:** `03-Layout-50-sets.md` (all 50 sets kept, set IDs LA-01 to LA-50).
**Date:** 2026-12-03

## 1. Dedupe replacements (6, all 1-for-1, same subcategory)

Each old URL was also used in an earlier category (order: Colours, Lighting, Layout, Walls, Furniture, Decor, Mood); the earlier category keeps the first use. Every replacement was verified before use: found via a `site:pexels.com` search result naming the photographer and describing the photo (LA-08's photographer Dilan Ceviz was confirmed by opening the Pexels photo page), checked against all 7 per-category files (`01`–`07`) — none of the 6 new photo IDs appears in any other category file — and HEAD-checked + downloaded (see §2). No replacement reuses an image already in the library.

| Set / side | Subcategory | Old (removed from Layout) | New |
|---|---|---|---|
| LA-02 A | 2.1 open vs closed — open side | Open Plan Living Interior — https://www.pexels.com/photo/open-plan-living-interior-6492403/ — Max Vakhtbovych (kept in Colours C-21) | **Dining Area in House Interior** — https://www.pexels.com/photo/dining-area-in-house-interior-7601142/ — **Curtis Adams** — "Spacious and modern open-plan living and dining area with natural light and stylish furnishings" — the open side of 2.1. |
| LA-08 A | 2.2 zoning — zoned side | Sofa and armchairs in modern room — https://www.pexels.com/photo/sofa-and-armchairs-in-modern-room-6758357/ — Max Vakhtbovych (kept in Colours C-23) | **Armchairs, Table and Carpet in Living Room** — https://www.pexels.com/photo/armchairs-table-and-carpet-in-living-room-19724754/ — **Dilan Ceviz** (confirmed on the opened photo page) — "A stylish living room featuring armchairs, a patterned rug, and an art piece under warm lighting" — rug + armchairs mark the zone. |
| LA-09 A | 2.2 zoning — zoned side | Armchairs, a Sofa and a Rug in a Vintage Living Room — https://www.pexels.com/photo/armchairs-a-sofa-and-a-rug-in-a-vintage-living-room-14949637/ — Joel Zar (kept in Colours C-46) | **Elegant Vintage Interior with Green Velvet Sofa** — https://www.pexels.com/photo/elegant-vintage-interior-with-green-velvet-sofa-33052477/ — **Busenur Demirkan** — "A cozy interior featuring a green velvet sofa, houseplant, and classic rug" — the rug gathers the seats into a zone. |
| LA-22 B | 2.4 privacy vs openness — open side | A Cozy Living Room with Glass Wall — https://www.pexels.com/photo/a-cozy-living-room-with-glass-wall-12441656/ — Esteban Santiago Gonzalez (kept in Colours C-41) | **A Living Room with a Big Glass Window** — https://www.pexels.com/photo/a-living-room-with-a-big-glass-window-5105918/ — **Diego Concepción** — "Modern living room interior featuring large windows and lush jungle view" — open to the outside through glass. |
| LA-43 B | 2.8 small-space — small living room side | Small Living Room in the Apartment — https://www.pexels.com/photo/small-living-room-in-the-apartment-18470969/ — Alan Antony (kept in Colours C-43) | **Bright Interior with a Gray Sofa and a Wooden Coffee Table** — https://www.pexels.com/photo/bright-interior-with-a-gray-sofa-and-a-wooden-coffee-table-19966793/ — **Alex Tyson** — "A cozy and modern living room featuring a grey sofa and wooden coffee table" — a small living room on its own. |
| LA-48 A | 2.8 small-space — studio side | Interior of modern studio apartment furnished with sofa and counter — https://www.pexels.com/photo/interior-of-modern-studio-apartment-furnished-with-sofa-and-counter-7018831/ — Max Vakhtbovych (kept in Colours C-28) | **Contemporary apartment with kitchen living room and dining zone** — https://www.pexels.com/photo/contemporary-apartment-with-kitchen-living-room-and-dining-zone-7019016/ — **Max Vakhtbovych** — "Contemporary studio apartment with chic interior design and minimalist decor" — living, kitchen and dining zones in one small studio room. |

Each replacement entry in the file was updated in place: title, source page, photographer, why-it-fits, contrast wording, direct image URL and licence tag. Nothing else in those sets was changed.

## 2. Direct URLs + downloads

- **Direct image URL pattern (all 100):** `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&w=1260&h=750&dpr=1`
- **HEAD check:** every one of the 100 direct URLs was HEAD-checked with `curl -I` (timeout 15 s, 1 retry). **100/100 returned HTTP 200 + `image/jpeg`. 0 HEAD failures.**
- **Downloads:** every image downloaded to `images/layout/<SET-ID>/<SET-ID>-1.jpg` (side A) / `<SET-ID>-2.jpg` (side B), e.g. `images/layout/LA-01/LA-01-1.jpg`. Each file was verified with `file` as a JPEG image. **Downloaded: 100. Failed: 0.** Total on disk: 100 files in 50 folders, 9.2 MB; a `find … -exec file` check found no non-JPEG files.
- **Dead-link replacements: 0.** No direct URL was dead/404/non-image, so no further 1-for-1 replacement was needed beyond the 6 dedupe replacements above. No dead links are kept.
- **Note:** the single direct URL previously listed (old LA-02 A, photo 6492403) belonged to a deduped image; it was removed with that entry and the replacement (7601142) has its own HEAD-verified direct URL. There are now **0** "Not extracted" direct-URL lines in the file (was 99).

## 3. Licence tagging

- **Licence tag: Pexels — 100/100 entries.** Every entry in `03-Layout-50-sets.md` now carries a `Licence tag: Pexels` line (in addition to the existing `Licence: Pexels Licence` line). No other licence appears in Layout.

## 4. Unsplash

- **Unsplash added: 0. Unsplash NOT FOUND — blocked.**
- Tried once via curl, as instructed: `https://unsplash.com/s/photos/living-room` and the `https://unsplash.com/napi/search/photos?query=…` API. The search page/API returned an Anubis bot-challenge "Something went wrong" HTML page instead of photo results, and the official API (`api.unsplash.com`) returns 401 without an access key (no key available). No Unsplash links, photographers or URLs were invented. Nothing was inserted into the 50 sets and the image count was not changed.

## 5. Counts — confirmation

- **Sets: 50** (LA-01–LA-50, verified by heading count).
- **Images: 100** (100 source pages; 100 direct URLs matching their photo IDs; 100 downloaded files).
- **Photo IDs in Layout: 100 unique, 0 duplicates** within Layout (checked by extracting all source-page photo IDs).
- **Old dedupe URLs:** none of the 6 removed URLs remains as a Layout entry (photo 6492403 is mentioned once only in a historical Method note explaining the original page-open check, and is no longer an entry).
- **New IDs vs the rest of the library:** none of the 6 new photo IDs appears in any other per-category file (Colours, Lighting, Walls, Furniture, Decor, Mood).
- **Total image count for Layout unchanged: 100.** All replacements were 1-for-1.
- **Other files untouched:** no other per-category file was edited; nothing was deleted.

## 6. What changed in `03-Layout-50-sets.md`

- The 6 entries above replaced in place (title / source page / photographer / why-it-fits / direct URL / licence tag).
- Every entry gained a HEAD-verified `Direct image URL:` and a `Licence tag: Pexels` line.
- A "FIX note (2026-12-03)" section was added near the top, Method point 6 was updated to describe the FIX-pass direct URLs, and two stale lines (Method point 2 mentioning photo 6492403 as the current LA-02 A, and the Gaps bullet saying only LA-02 A had a direct URL) were corrected to reflect the FIX pass.
- No sets, set IDs, contrasts, or other entries were changed.

## 7. Honest limits

- Contrast wording for the 6 replacements rests on the Pexels search-result title + description (and, for LA-08, the opened photo page), not on a visual inspection of the image — same limit as the original file; eyeball each pair before quiz use.
- Unsplash could not be verified from this environment (bot challenge / 401); a live-browser pass may succeed where curl did not, but no Unsplash image is claimed here.
