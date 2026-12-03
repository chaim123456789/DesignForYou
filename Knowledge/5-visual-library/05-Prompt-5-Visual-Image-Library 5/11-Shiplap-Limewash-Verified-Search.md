# Prompt 5 — Shiplap + Limewash — Verified Search

**Date:** 2026-12-03
**Research Agent, READ ONLY.** Nothing posted, messaged or uploaded. Nothing deleted. The 840-image core library is unchanged (50 Walls sets / 100 images). The two images below are **supplementary** — they do not change the 840 total.

**Verification rule applied (no exceptions):** a photo counts as shiplap / limewash ONLY if its source-page caption / title / description explicitly says "shiplap" or "limewash" / "lime wash", AND the source page was checked, AND the downloaded image was visually inspected and actually shows it (shiplap = horizontal overlapping wood planks with shadow gaps; limewash = mottled, matte, cloudy mineral finish, not just a plain white wall). Anything failing any part is marked NOT VERIFIED and is not used as shiplap / limewash.

**Sources searched:** Openverse API (10 queries: shiplap wall, shiplap interior, shiplap, wood shiplap panelling, tongue and groove shiplap, limewash wall, limewash, lime wash plaster, lime paint wall, limewash interior — plus a later chalk-paint-wall check), Wikimedia Commons API (intitle search + imageinfo), Pexels search pages (opened: pexels.com/search/limewash/), Unsplash napi search (limewash 24 results, shiplap 54 results), browser search (Pexels / Unsplash limewash + shiplap). Flickr source pages could **not** be opened by the text fetcher (HTTP 403 — see Limitations); for Flickr candidates, verification rests on the Openverse API record (title, creator, licence, tags) plus visual inspection of the downloaded image. A live-browser check of the Flickr pages is still needed before publishing.

---

## 1. SHIPLAP — FOUND (interior)

### FOUND — S2 "Shiplap and gas cooktop!" (interior kitchen) — USE THIS ONE

- **Source page:** https://www.flickr.com/photos/23994900@N02/32306499807
- **Direct image URL:** https://live.staticflickr.com/7909/32306499807_0ae183eaa1_b.jpg (1024 × 683)
- **Licence:** CC BY 2.0 — https://creativecommons.org/licenses/by/2.0/ — Commercial-Safe (List A)
- **Photographer / author:** LakeMartinVoice
- **Exact caption wording:** title "Shiplap and gas cooktop!" (Openverse record: fields_matched = title; tags include "shiplap" — note: the tag list shown is property/location tags, the word "shiplap" is in the title, not the tag list)
- **HEAD-check:** one HEAD/GET returned HTTP 200, Content-Type image/jpeg (empty User-Agent, 2026-12-03). Later fetches returned HTTP 429 (Flickr CDN rate-limiting this environment after bursts) — the URL is live, not dead. Full-size (1024 px) download failed on 429; the saved binary is the 600 × 400 Openverse thumbnail of the same photo — re-download the full size from the direct URL before publishing (it returned 200 once).
- **Visual inspection verdict: PASS.** Downloaded image viewed directly: an interior kitchen — white horizontal shiplap with clear shadow gaps on the wall behind and beside the gas cooktop, on both the back wall and the right-hand wall, between white cabinets, above a granite worktop. It is a finished interior shiplap wall, not a construction shot.
- **Saved binary:** `images/walls/shiplap-verified-01.jpg` (600 × 400 JPEG, Openverse thumbnail — see HEAD note above)
- **Why it fits:** subcategory 4.4 panelling — a real interior shiplap wall to pair against a plain painted wall (e.g. W-27 B) in a "shiplap vs plain" quiz set. This is the image W-30 was standing in for.
- **Caveat:** Flickr source page not openable by the text fetcher (403). Confirm on the live Flickr page before publishing.

### FOUND, EXTERIOR ONLY — S1 "Shiplap house wall" — supplementary, NOT an interior quiz image

- **Source page:** https://commons.wikimedia.org/w/index.php?curid=70757518 (file page opened and read 2026-12-03; also used on en.wikipedia.org "Shiplap")
- **Direct image URL:** https://upload.wikimedia.org/wikipedia/commons/6/6f/Shiplap_house_wall.jpeg (4638 × 2609)
- **Licence:** CC BY-SA 2.0 — https://creativecommons.org/licenses/by-sa/2.0/ — Commercial-Safe (List A)
- **Photographer / author:** Barry Dale Gilfry from Colorado (Wikimedia Commons API extmetadata: Artist = Barry Dale Gilfry; transferred from Flickr via #flickr2commons)
- **Exact caption wording:** file title "Shiplap house wall"
- **HEAD-check:** HTTP 200, Content-Type image/jpeg (2026-12-03)
- **Visual inspection verdict: PASS as shiplap, FAIL as interior.** Downloaded image viewed directly: a house EXTERIOR — horizontal painted wood planks with shadow gaps across the whole wall, turquoise window frame, drainpipe, grass and dandelions at the base. The planks are unmistakably shiplap, but it is outside, not a room.
- **Saved binary:** `images/walls/shiplap-exterior-supplementary-01.jpg` (1200 × 675 resized copy; original is 11 MB at the direct URL)
- **Use:** only as a "what shiplap looks like" reference, labelled EXTERIOR. Do not use it as an interior panelling quiz image.

### Checked and rejected (shiplap)

| Candidate | Source / licence | Why rejected |
|---|---|---|
| "SHIPLAP SIDING, GOLDEN, COLORADO" — foto_graffiti | Flickr, CC BY-SA 2.0 — https://www.flickr.com/photos/40651993@N07/25980454663 | Title says shiplap, but it is exterior siding (a building outside). Not downloaded/inspected — exterior, so not an interior candidate. |
| "Shiplap House" — pasa47 | Flickr, CC BY 2.0 — https://www.flickr.com/photos/53301297@N00/29585821468 | Title says shiplap, but it is a whole house exterior. Not an interior candidate. |
| "Making My Own Shiplap From Plywood." — waynewalterberry | Flickr, CC BY-SA 2.0 — https://www.flickr.com/photos/33509969@N08/52674790871 | DIY in progress — plywood planks being made/installed, not a finished interior wall. |
| "Hanging out in Houston… Is that shiplap?" — germanny | Flickr, CC BY-SA 2.0 — https://www.flickr.com/photos/18555503@N00/32289843278 | Caption is a QUESTION ("Is that shiplap?"), not a statement. Fails the caption rule. |
| "Hanging out in Houston…" / Bletchley Park Hut 1 photos — ell brown | Flickr, CC BY 2.0 | Titles do not say shiplap; they matched the search only. Not caption-verified. |
| Unsplash napi "shiplap" (54 results) | Unsplash Licence | 0 of 20 checked results mention shiplap in alt text, description or tags. Closest — "a white wooden wall with a plant on top of it" (Ch Photography) — does NOT say shiplap. No caption-verified Unsplash shiplap. |
| "Shiplap Coffee 1532" / "Shiplap Shop 7762" — Chris Light | Wikimedia Commons, CC BY-SA | Titles say shiplap, but both are shop/building exteriors (Commons intitle search). Not interior candidates. |

### Shiplap recommendation

**Use S2 as the verified interior shiplap image** (supplementary to the 50 Walls sets; pair it against a plain wall for a new "shiplap vs plain" contrast). Keep S1 as an exterior reference only. No other interior shiplap was found — S2 is the single verified interior example.

---

## 2. LIMEWASH — NOT FOUND (interior)

**Verdict: NOT FOUND for an interior limewash finish.** No caption-verified interior limewash photo was found on any allowed source after a broad search. This is not for lack of limewash photos — caption-verified limewash photos exist, but every one found is an **exterior** building finish, or a damaged wall (see below).

### Search coverage

- **Openverse API:** "limewash" 240 results, "limewash wall" 240, "limewash interior" 240, "lime wash plaster" 19, "lime paint wall" 127. First 20 of each checked: almost all are exterior limewashed buildings, cottages, churches and barns, plus unrelated results (Openverse ranking is loose — "lime paint wall" returned school renovations, murals and flowers).
- **Wikimedia Commons intitle search:** only 1 file with "limewash" in the title — "Limewash and slate, Glyn-gath" (exterior, see below).
- **Pexels:** search page https://www.pexels.com/search/limewash/ opened 2026-12-03 — 4.4K photos claimed, but none of the ~90 visible results is captioned limewash (titles are generic: "textured white brick wall", "white monochrome wall texture", "weathered brick wall", etc.). Still NOT FOUND on Pexels.
- **Unsplash napi:** "limewash" 24 results — 1 hit in a description: "A cobbled street with old, lime washed houses" (Vatroslav Bank) — EXTERIOR street. All other results are generic distressed/peeling walls with no mention of limewash. No interior limewash.
- **Browser search:** only articles that cite Pexels images for other subjects, and Instagram/Facebook posts (forbidden sources) showing limewash interiors — not usable.

### Checked and rejected (limewash)

| Candidate | Source / licence | Caption | Visual verdict / why rejected |
|---|---|---|---|
| "Lower Brockhampton - limewash" — muffinn | Flickr, CC BY 2.0 — https://www.flickr.com/photos/26445715@N00/13827230293 | Title says limewash | **EXTERIOR.** Downloaded thumb viewed: a historic timber-framed building from outside, white limewashed infill panels, roof, sky. Not an interior finish. |
| "Old limewashed building" — david treacy | Wikimedia Commons, CC BY-SA 2.0 — https://commons.wikimedia.org/w/index.php?curid=13494679 | Title says limewashed | **EXTERIOR.** Downloaded image viewed: a white limewashed building on a street corner, road, stone wall. Not interior. |
| "Limewashed cottages, Lea" — Jaggery | Wikimedia Commons, CC BY-SA 2.0 — https://commons.wikimedia.org/w/index.php?curid=117261251 | Title says limewashed | **EXTERIOR.** Downloaded image viewed: a row of white limewashed cottages on a village road, cars, grass. Not interior. |
| "Limewash and slate, Glyn-gath" — ceridwen | Wikimedia Commons, CC BY-SA 2.0 — https://commons.wikimedia.org/w/index.php?curid=13943807 | Title says limewash | Exterior building with slate roof (Geograph). Not interior. |
| "A cobbled street with old, lime washed houses" — Vatroslav Bank | Unsplash, Unsplash Licence — https://unsplash.com/photos/a-cobblestone-street-lined-with-white-brick-buildings-Xzih45d5FgQ | Description says "old, lime washed houses" | **EXTERIOR** street scene. Not interior. |
| "cob wall lime wash" — Ashley Basil | Flickr, CC BY 2.0 — https://www.flickr.com/photos/28438417@N08/3727489476 | Title "cob wall lime wash"; tags include limewash | **REJECTED on visual inspection.** Downloaded thumb viewed: a peeling, damaged wall — flaking red/white paint over cob, patchy and stained. It is a ruined wall, not a limewash finish a homeowner would choose. Caption-verified as lime wash on cob, but unusable as a quiz image. |

### Best HONEST alternative for limewash (labelled ALTERNATIVE, NOT limewash)

**Use images already verified in the library — no new image needed:**

- **W-16 A "Textured Orange Wall"** (Edgard Motta, Pexels Licence, already in Walls, List A) — close-up of a rough, grainy, matte textured plaster wall — **vs W-12 B smooth white wall** (already in Walls).
- **Label it exactly:** "ALTERNATIVE — matte textured mineral plaster (NOT limewash). Teaches the same contrast limewash would teach: mottled, matte, hand-finished texture vs flat smooth paint."
- **What it is NOT:** it is not limewash — the Pexels caption says "textured", not limewash. Do not call it limewash anywhere in the quiz.
- Why this is the best alternative: it is already Pexels-verified and downloaded, it is visibly mottled and matte (the visual quality limewash is chosen for), and it pairs cleanly against the smooth wall already in W-12. A separate Openverse check for "chalk paint wall" (240 results) returned only chalkboards and unrelated photos — no better verified alternative was found.

### Limewash recommendation

**Keep limewash as NOT FOUND (interior) — do not relabel any proxy as limewash.** Use the W-16 A vs W-12 B alternative above, clearly labelled as textured plaster, NOT limewash. If Micog wants a true limewash interior photo, the only honest routes left are: (a) a live-browser pass on the Flickr/Unsplash pages that the text fetcher cannot open, or (b) asking a limewash paint brand for a press image with written permission (none was found stating permission — see 08-Manufacturer-Notes.md pattern: no catalogue image without explicit permission).

---

## 3. Limitations to carry forward

1. **Flickr pages cannot be opened by the text fetcher (HTTP 403)** — both Flickr source pages in this report (S2, L2) were checked via their Openverse API records, not by opening flickr.com. Confirm them in a live browser before publishing.
2. **Flickr CDN rate-limits (HTTP 429)** after bursts in this environment — S2's full-size file could not be downloaded here; the saved binary is the 600 px Openverse thumbnail. The direct URL returned HTTP 200 once, so it is live.
3. **Openverse also rate-limits (HTTP 403)** after many queries — searches were done in small batches with waits.
4. **Contrast for S2 was visually verified; S1, L1, L2, L3, L4 were visually verified.** All other candidates in the rejected lists were judged on title/caption/source, not by downloading each image — they were rejected as exterior, unfinished, or not captioned, which does not need a download to establish.
5. Nothing was deleted. Core library: 350 sets / 840 images, unchanged. Walls: 50 sets / 100 images, unchanged.

---

## DECISION — 2026-12-03 (Micog decision, applied after live-browser checks)

### Shiplap S2 — FOUND — PUBLISH-READY
- Was FOUND-PROVISIONAL, NOT PUBLISH-READY. Now FOUND — PUBLISH-READY.
- Full-size re-download DONE: images/walls/shiplap-verified-01.jpg is now 1024 x 683 JPEG, 158K, HTTP 200. Thumbnail preserved as images/walls/shiplap-verified-01-thumbnail-600x400.jpg (600 x 400). Neither file deleted.
- Live Flickr check DONE 3 Dec 2026, 15:24-15:25 GMT: page https://www.flickr.com/photos/23994900@N02/32306499807 — LIVE, photo visible, no gone/removed/licence-changed indication. Title "Shiplap and gas cooktop!" matches exactly (page heading and tab title). Author: LakeMartinVoice (display name John Coley, profile /photos/lakemartinvoice/). Caption: "Shiplap and gas cooktop! | by LakeMartinVoice". Licence: CC BY 2.0, https://creativecommons.org/licenses/by/2.0/, "Some rights reserved", Public, Safe, Photo. Visual: white/cream horizontal shiplap in an interior kitchen, behind/around a stainless-steel gas cooktop/range with control knobs and range hood above, flanked by white cabinets and light stone worktops. Uploaded 1 March 2019, Taken 26 Feb 2019, Nikon D600.
- Both conditions 1a (full-size download) and 1b (live check matches) are DONE.
- Quiz set: S2 paired against W-27 B plain painted wall ("White Sofa Beside White Wall", RDNE Stock project, Pexels) for "shiplap vs plain", subcategory 4.4. Attribution: LakeMartinVoice, CC BY 2.0. See 12-Supplementary-Decision-Sets.md, Set A.

### Shiplap S1 — EXTERIOR REFERENCE ONLY
- "Shiplap house wall", Barry Dale Gilfry, CC BY-SA 2.0, https://commons.wikimedia.org/w/index.php?curid=70757518. Kept as exterior reference only. Do NOT use as an interior quiz image.

### Interior limewash — still NOT FOUND
- True interior limewash remains NOT FOUND after the live-browser pass below. Do NOT relabel any proxy as limewash.
- Alternative set created in 12-Supplementary-Decision-Sets.md, Set B, with the exact label: "ALTERNATIVE — matte textured mineral plaster (NOT limewash). Teaches mottled, matte, hand-finished texture vs flat smooth paint." Images: W-16 A "Textured Orange Wall" (Edgard Motta, Pexels) vs W-12 B smooth white wall (HIEU NGUYEN, Pexels). No new image needed. The word limewash appears in that file ONLY in that one label line.
- Unsplash live check — NOT FOUND, checked live 3 Dec 2026: search https://unsplash.com/s/photos/limewash-interior returned exactly 1 photo. Sole candidate: https://unsplash.com/photos/a-book-is-sitting-on-a-shelf-with-a-vase-lMXaEkMMfiY, photographer mk. s (For Unsplash+), title "Ceramic pitcher and books in niche", alt "a book is sitting on a shelf with a vase", published 11 April 2023, Unsplash+ Licence. Tags: Books, Interior Design, Home Decor, etc. — none mentions limewash. The wall looks textured/plaster-like but the caption/alt/tags never identify it as limewash, so it does NOT qualify.

### Counts
- Core library unchanged: 350 sets / 840 images. Plus 2 supplementary images (S2 full-size + S1 exterior). Do not change the 840 core count. Nothing deleted.
