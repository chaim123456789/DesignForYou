# Prompt 5 FIX — Furniture (05-Furniture-50-sets.md) — Report, 2026-12-03

Research Agent, READ ONLY. No posting, messaging or uploading. Only find + save + summarise in local files. Nothing deleted from the library file (only entries replaced in place, 1-for-1).

## Confirmation

- **Furniture still has 50 sets (F-01 to F-50) and 100 images.** Verified by script after editing: 50 set headers, 100 "Source page:" lines, 100 "Direct image URL:" lines, 100 "Licence tag:" lines in the set sections; 100 unique source URLs and 100 unique direct URLs within Furniture.
- File edited in place: `05-Furniture-50-sets.md` (FIX log section added, Method/Gaps/Summary updated, source breakdown updated).
- Downloads: `images/furniture/<SET-ID>/<SET-ID>-<n>.jpg` — 50 subfolders, 100 files.

## 1. Dedupe — 1 replacement

Per `_FIX-dedupe-map.json` (order Colours, Lighting, Layout, Walls, Furniture, Decor, Mood; Lighting keeps the first use):

| Set | Old (removed) | New |
|---|---|---|
| F-11 White (8.2, white vs black) | "Peggy's Zen living room makeover, white sofa…" by Wonderlane, CC BY 2.0, https://www.flickr.com/photos/71401718@N00/465852851 (also in Lighting L-14 and Mood M-13) | "White Sofas, 2015" by Richard C. Anderson, CC BY 2.0, https://www.flickr.com/photos/7447588@N08/19783300323, direct https://live.staticflickr.com/303/19783300323_d2f130c68e_b.jpg, Openverse https://api.openverse.org/v1/images/9c31e022-da72-47e0-a3e2-e122d7396786/ |

- Same subcategory (8.2), same licence type (CC BY 2.0). New URL checked against all 7 per-category files before use — not used anywhere else. Visually checked from the download: two white sofas in a bare room (one reads slightly grey-green in the washed-out light, but both are white sofas).
- Lighting L-14 still holds the old URL (it keeps it per the map); Mood's copy was already gone when re-checked (the parallel Mood worker appears to have replaced it).

## 2. Weak sets — 8.7 multifunctional (F-43 to F-50)

Openverse API searched for "sofa bed", "sleeper sofa", "folding desk", "storage ottoman", "extendable table", "convertible furniture", "folding chair", "folding chairs", "futon sofa", "desk bookshelf", "murphy bed". Pexels search via curl was blocked (HTTP 403 on pexels.com/search/sofa%20bed/), so no new Pexels image was verified this pass. **All 8 multifunctional images were visually inspected from the downloaded files, not judged on titles alone.** That inspection found 2 more failures the titles had hidden (F-47, F-48).

### Verified real — 7 of 8 sets

| Set | Multifunctional image | How verified |
|---|---|---|
| F-43 | Pexels sofa bed (Max Vakhtbovych, kept) | Grey fold-out sofa in a room; sofa-bed per the Pexels description verified 2026-12-03. Conversion not visible in the single still. |
| F-44 | **REPLACED** — "Free sofa bed" by Caitlinator, CC BY 2.0, https://www.flickr.com/photos/21484712@N00/4273060238 | Old Pexels studio photo showed a separate sofa AND a separate bed in one room — not one multifunctional piece. New photo is a striped 3-seat sofa bed (title-verified; conversion not visible in the still). **LICENCE CHANGE: Pexels Licence -> CC BY 2.0.** |
| F-45 | Convertible sofa bed chaise (kept) | Product graphic shows the same piece as sofa / bed / chaise — conversion visible. |
| F-46 | Shabby & Chic Daybed (kept) | Floral daybed visible — sit by day, sleep by night. |
| F-47 | **REPLACED** — "New sofa bed!" by thepatrick, CC BY 2.0, https://www.flickr.com/photos/93529274@N00/3358812056 | Old "building the ikea futon-sofa-bed" photo showed only unassembled wooden parts and instructions on the floor — no futon sofa-bed at all. New photo shows a futon-style sofa bed laid flat as a bed. **LICENCE CHANGE: CC BY-SA 2.0 -> CC BY 2.0.** |
| F-48 | **REPLACED** — "Coleman folding chair." by MIKI Yoshihito, CC BY 2.0, https://www.flickr.com/photos/7940758@N07/8108180466 | Old "C151C foldable chairs" photo is a Singapore MRT train interior with fixed bench seats — no foldable chairs visible at all. New photo is a folding camp chair with X-frame, outdoors. **LICENCE CHANGE: CC BY-SA 4.0 -> CC BY 2.0.** |
| F-49 | Nesting tables (kept) | Nested tables visible in both views — tables that tuck together. |
| F-50 | Fold-away side **REPLACED** — "Completely refinished mid-century modern folding desk" by Paris on Ponce & Le Maison Rouge, CC BY 2.0, https://www.flickr.com/photos/93887713@N00/8534098951 | Old "Bedroom desk" title did not say folding/fold-away, so the fold-away side was unverified. New photo shows a fold-out desk with shelves. **LICENCE CHANGE: CC0 1.0 -> CC BY 2.0.** |

### NOT FOUND — 1 half-set (marked honestly, not kept as FOUND)

- **F-50, combined desk+bookshelf side: NOT FOUND.** The kept "Home Office" photo shows a home office with a desk, but no bookshelf/storage is visible. No verified replacement was found:
  - "Desk Bookshelf (right)" (Travelin' Librarian, CC BY-NC-SA 2.0) — visually checked: close-up of books on a shelf, **no desk visible at all**. Rejected.
  - "Portrait, interior, desk, bookshelf Fortepan 6863" (CC BY-SA 3.0) — visually checked: a vintage portrait of a man at a desk; the furniture is incidental, the image is a portrait, not a furniture shot. Rejected.
- **F-50 is therefore marked PARTIALLY VERIFIED in the file (not fully FOUND)**, with the NOT FOUND note on the F-50-1 entry and in the Summary. The set and its 2 images stay in the file so the 50-set / 100-image counts are preserved; the combined side is flagged, not presented as verified.

## 3. Dead link found by HEAD check — 1 further replacement

| Set | Old (removed) | New |
|---|---|---|
| F-13 Red (8.2, red vs blue) | "Red armchair" by Mamcmi, CC0 1.0, https://upload.wikimedia.org/wikipedia/commons/e/ef/Red_armchair.png — **HEAD 404** | "Spiffy Red velvet chairs 5th floor Belmar Hotel, Mazatlan, Sinaloa, Mexico" by Wonderlane, CC0 1.0, https://www.flickr.com/photos/71401718@N00/4152674506, direct https://live.staticflickr.com/2486/4152674506_a938017470_b.jpg |

- Same subcategory (8.2), same licence type (CC0 1.0). New URL checked against all 7 files — not used elsewhere. Visually checked: red velvet armchairs in a hotel lobby.
- Note: a first candidate, "Big Red Chair" (cogdogblog, CC0), was downloaded and then **rejected on visual check** — it is a snow-covered oversized chair sculpture outdoors, not a real armchair. Its file was deleted and replaced by the red velvet chairs above.

## 4. Direct URLs + downloads

- Every entry already had a "Direct image URL:" field; all 100 were kept/completed (no entry lacked one).
- **HEAD check** (curl -I, full browser UA, 15 s timeout, 1 retry, following redirects): **99/100 HTTP 200, 1× 404** (F-13, replaced — see §3). All 6 replacement URLs HEAD-checked 200 before being written in.
  - Caution for future checks: a short `Mozilla/5.0` user-agent gets false 403s from Flickr/CloudFront on HEAD; the full browser UA returns 200 and GET downloads succeed. HEAD results here use the full UA.
- **Downloads: 100 downloaded, 0 replaced-for-dead-download, 0 failed.** Every binary saved to `images/furniture/<SET-ID>/` (e.g. `images/furniture/F-01/F-01-1.jpg`, extension from content-type) and verified as an image with `file` (100/100 image magic, 0 non-images). Total 22,129,353 bytes (22.1 MB).
- Replaced files were re-downloaded under the same `<SET-ID>-<n>.jpg` names, so every entry's file matches its current URL.

## 5. Licence tagging

"Licence tag:" added to all 100 entries (canonical tag = licence name + exact version where known).

| Licence tag | Count |
|---|---|
| CC BY 2.0 | 70 |
| CC BY-SA 2.0 | 19 |
| CC0 1.0 | 4 |
| CC BY-SA 4.0 | 3 |
| CC BY 3.0 | 2 |
| CC BY-SA 3.0 | 1 |
| Pexels | 1 |
| **Total** | **100** |

- **BY-NC / BY-NC-ND: 0 — none in Furniture.** Nothing flagged as non-commercial-only.
- Licence changes on replacements (noted per entry in the file and in §§1–3 above): F-44 Pexels -> CC BY 2.0; F-47 CC BY-SA 2.0 -> CC BY 2.0; F-48 CC BY-SA 4.0 -> CC BY 2.0; F-50-2 CC0 1.0 -> CC BY 2.0. F-11 and F-13 replacements kept the same licence type. No replacement introduced a BY-NC licence.
- Source breakdown after FIX: flickr 91, wikimedia 5, brooklynmuseum 2, wordpress 1, Pexels 1 (was flickr 88, wikimedia 7, Pexels 2).

## 6. Unsplash — NOT FOUND (blocked), 0 added

- One direct attempt, 2026-12-03: `curl` to `https://unsplash.com/s/photos/sofa-bed` returned **HTTP 401 with an Anubis bot-check page** ("Checking your browser before accessing unsplash.com") — still blocked, same as before.
- **0 Unsplash images added, none invented, none inserted into the 50 sets.** Unsplash remains for a live-browser follow-up pass.

## 7. Replacements log (old -> new, all 6)

1. F-11-1 (dedupe): flickr 465852851 (Wonderlane white sofa, CC BY 2.0) -> flickr 19783300323 "White Sofas, 2015" (Richard C. Anderson, CC BY 2.0).
2. F-13-1 (dead 404): wikimedia Red_armchair.png (Mamcmi, CC0 1.0) -> flickr 4152674506 "Spiffy Red velvet chairs…" (Wonderlane, CC0 1.0).
3. F-44-1 (8.7 proxy): Pexels 4857775 (Rachel Claire, Pexels) -> flickr 4273060238 "Free sofa bed" (Caitlinator, CC BY 2.0). Licence change noted.
4. F-47-1 (8.7 parts photo): flickr 164810877 "building the ikea futon-sofa-bed" (hotzeplotz, CC BY-SA 2.0) -> flickr 3358812056 "New sofa bed!" (thepatrick, CC BY 2.0). Licence change noted.
5. F-48-1 (8.7 train interior): wikimedia C151C_foldable_chairs.jpg (zhenkang, CC BY-SA 4.0) -> flickr 8108180466 "Coleman folding chair." (MIKI Yoshihito, CC BY 2.0). Licence change noted.
6. F-50-2 (8.7 unverified fold-away): flickr 52735593203 "Bedroom desk" (ospp0, CC0 1.0) -> flickr 8534098951 "Completely refinished mid-century modern folding desk" (Paris on Ponce & Le Maison Rouge, CC BY 2.0). Licence change noted.

All 6 new source URLs were checked against all 7 per-category files before use — none was already used anywhere in the library. Re-check after editing: Furniture has 100 unique source URLs, 0 overlap with the other 6 category files as they now stand.

## 8. Caveats

- 8.7 sofa-beds (F-43, F-44, F-47): the sofa-bed is visible in sofa position; its conversion to a bed is title/description-verified, not visible in the single still — except F-45, whose product graphic shows all positions. This is stated in the file.
- F-11's new image shows two white sofas in a bare room; one reads slightly grey-green in the washed-out light. It is unambiguously white sofas, but a cleaner single-sofa shot would be better if one is found later.
- The other Furniture-kept duplicates in `_FIX-dedupe-map.json` (F-12, F-27, F-39) are kept by Furniture; Mood replaces its copies — not this worker's job.
