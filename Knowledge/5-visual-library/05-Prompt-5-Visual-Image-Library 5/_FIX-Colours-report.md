# Prompt 5 FIX — Colours report (2026-12-03)

Worker: Prompt 5 FIX worker, COLOURS only. File fixed in place: `01-Colours-50-sets.md`.
Downloads: `images/colours/<SET-ID>/<ID>.<ext>` (148 files, 19,578,755 bytes ≈ 19 MB).

## Final confirmation

- **Sets: 50 / 50** (`## C-01` … `## C-50` headings present, 50 `Contrast:` lines, 50 `---` separators)
- **Images: 148 / 148** (`### C-xx.y` entries; 148 `Source page:` lines, 148 `Direct image URL:` lines, 148 `Licence tag:` lines, 148 `Local file:` lines; every listed local file exists on disk)
- Total image count unchanged (148). No set gained or lost an image.

## 1. Dedupe — verified, no replacements needed

Checked `_FIX-dedupe-map.json` (23 duplicate-URL groups): **17 Colours URLs are the KEEP copy, 0 Colours entries are marked REPLACE**. Colours keeps all its duplicate uses (it is first in the order Colours, Lighting, Layout, Walls, Furniture, Decor, Mood). No dedupe change was made to this file.

## 2. Weak sets

- **C-25 — marked 2-image set.** Line `Note: 2-image set (not 3)` added under the `## C-25` heading. No 3rd image added (would break the 840 total).
- **C-41 — marked 2-image set.** Same note added under the `## C-41` heading. No 3rd image added.

## 3. The 4 "check visually" Wikimedia images — all eyeballed as downloaded files

| ID | Old image | Verdict (viewed 2026-12-03) | Action |
|---|---|---|---|
| C-17.2 | Canopy bed of Amantaka Suite, Luang Prabang (Basile Morin, CC BY-SA 4.0) | **FAILS contrast claim.** The photo is bright/white — cream walls, white bedding, pale tiled floor, dark-wood bed frame. It is not a dark bedroom, and C-17 needs a dark one. | **REPLACED** (see below) |
| C-28.3 | Artchapiz apartment, Granada (Artchapiz, CC0) | **CONFIRMED.** White sofa with vivid red, yellow, blue and orange cushions + large colourful abstract painting — clearly vivid multicolour. | KEPT; fit note updated to record the visual confirmation |
| C-41.1 | Living Room, Green Gables (CP Hoffman, CC BY-SA 2.0) | **FAILS contrast claim.** Warm pink/peach patterned wallpaper, dark-green carpet, black leather furniture, white lace curtains. No blue anywhere, so it does not show analogous cool (blue + green). | **REPLACED** (see below) |
| C-47.3 | Living room of Little Holland House, Carshalton (Matt Brown, CC BY 2.0) | **CONFIRMED.** Rich dark-wood panelling, wood ceiling, fireplace with decorative tiles, patterned rug — rich, luxurious Arts & Crafts interior. | KEPT; fit note updated to record the visual confirmation |

No image in the file still carries a visual-check flag (0 occurrences of "check visually" remain; the 3 former flag wordings were rewritten as resolved confirmations).

## 4. Replacements (1-for-1; total stays 148)

### R1 — C-17.2 (subcategory 1.3 light vs dark; Wikimedia → Wikimedia)
- **Old:** Canopy bed of Amantaka Suite in Amantaka luxury Resort & Hotel in Luang Prabang Laos.jpg — Basile Morin — CC BY-SA 4.0 — https://commons.wikimedia.org/wiki/File%3ACanopy_bed_of_Amantaka_Suite_in_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg
- **New:** Thomas Hart Benton Home and Studio State Historic Site - home - a dark bedroom.jpg — Ser Amantio di Nicolao — CC BY-SA 4.0 (exact same licence) — https://commons.wikimedia.org/wiki/File%3AThomas_Hart_Benton_Home_and_Studio_State_Historic_Site_-_home_-_a_dark_bedroom.jpg
- **Reason:** old image is bright/white, not dark. New image visually confirmed dark (dim bedroom, four-poster bed, lamp glow, dark rug/floor). Found via Openverse (source=wikimedia, "dark bedroom"); licence verified via the Commons API `extmetadata` (CC BY-SA 4.0). Direct URL HEAD-checked 200 image/jpeg; downloaded to `images/colours/C-17/C-17.2.jpg` (167,948 bytes, JPEG verified with `file`). C-17 contrast line updated: "dark luxury canopy-bed bedroom" → "dark historic bedroom".

### R2 — C-41.1 (subcategory 1.6 harmony; Wikimedia → Wikimedia)
- **Old:** Living Room, Green Gables (3640354830).jpg — CP Hoffman — CC BY-SA 2.0 — https://commons.wikimedia.org/wiki/File%3ALiving_Room%2C_Green_Gables_%283640354830%29.jpg
- **New:** A plush green velvet armchair occupies the corner of a bright living room.jpg — Shixart1985 — **CC BY 2.0** — https://commons.wikimedia.org/wiki/File%3AA_plush_green_velvet_armchair_occupies_the_corner_of_a_bright_living_room.jpg
- **Reason:** old image is warm pink/peach with no blue — fails analogous cool. New image visually confirmed: large saturated-green velvet sofa/armchair filling the frame, living-room corner with side table + lamp. It is a close-up of the seating, not a whole room (stated in the fit note). It pairs with the blue sofa in C-41.2 as green + blue neighbours. Found via web search for Commons green living-room files; licence verified via the Commons API `extmetadata` (CC BY 2.0). Direct URL HEAD-checked 200 image/jpeg; downloaded to `images/colours/C-41/C-41.1.jpg` (373,882 bytes, JPEG verified with `file`). C-41 contrast line updated: "Green historic living room" → "Green velvet seating".
- **Licence change to note:** the replacement moves this one entry from CC BY-SA 2.0 to CC BY 2.0 (same CC BY family, different version/terms — CC BY 2.0 has no ShareAlike requirement). No exact CC BY-SA 2.0 green/blue interior was found after multiple searches (Commons search, Openverse "green living room interior" / "green bedroom interior" / "teal bedroom interior" / "blue and green living room"). Rejected candidates: Charles W. Goodyear House files (CC BY-SA 2.0 but exteriors of a brick house, not interiors); Sturehov Castle "Large bedroom" (CC BY-SA 3.0, mostly white/cream with only a green tiled stove); EFTA files (excluded on purpose in the original file — provenance unclear).

## 5. Direct URLs + downloads

- **HEAD-checks (curl, timeout 15 s, 1 retry):** all 148 candidate direct URLs returned HTTP 200 with an image content-type. Initially 147/148 passed on the first pass; the one failure was C-15.3, whose `.jpeg` pattern 404s because the photo is a **PNG** — the correct URL was taken from the source page's own image link (verified by opening the Pexels page) and HEAD-checks 200 image/png. No URL in the file is an untested guess.
- **Pexels direct URLs** (110): `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&w=1260&h=750&dpr=1` — the pattern was HEAD-verified per photo; the one pre-existing URL (C-01.2) was kept as listed.
- **Wikimedia direct URLs** (38): API-returned thumbnail/original URLs as originally listed (plus the 2 replacement thumb URLs above).
- **Downloads:** 148 files in `images/colours/C-01/` … `images/colours/C-50/`, named `<ID>.jpg` / `<ID>.png` by content-type (144 JPG, 4 PNG: C-14.2, C-15.3, C-37.1, C-37.2). All 148 verified with `file` as image data (0 non-images).
- **Counts: Downloaded 148 / Replaced 2 / Failed 0.** (The 2 replaced images are included in the 148 downloaded — their new files replaced the old files at the same paths.)
- Each entry now carries `Direct image URL:`, `Local file:` and `Licence tag:` lines.

## 6. Licence-tag counts (148 total)

| Licence tag | Count |
|---|---|
| Pexels | 110 |
| CC BY-SA 4.0 | 17 |
| CC BY 2.0 | 6 |
| CC BY-SA 3.0 | 4 |
| CC BY-SA 2.0 | 3 |
| CC0 | 3 |
| Public domain | 3 |
| No known copyright restrictions | 2 |
| **Total** | **148** |

Note vs the original file: CC BY 2.0 is 6 (was 5) and CC BY-SA 2.0 is 3 (was 4) — that is the single R2 licence change above; every other tag count is unchanged. No other entry's title, source page, licence or photographer changed: all 146 untouched entries were diffed against the pre-FIX parse and are identical on title / source page / licence / source.

## 7. Unsplash — NOT FOUND, still blocked, 0 added

Re-tried once per route on 2026-12-03:
- `unsplash.com/s/photos/interior-design` → **307 Unauthorized** (redirect to `/.within.website?redir=...`)
- Unsplash search API `https://unsplash.com/napi/search/photos?query=interior%20design` → **403 Forbidden**

0 Unsplash images added. No Unsplash links, photographers or URLs invented. Any future Unsplash additions would be supplementary only and are not in the 50 sets; the 148 count is unchanged.

## 8. Incident during this FIX — file damaged and restored (disclosed honestly)

While rewriting entries in place, a regex used to rebuild entry blocks had a faulty lookahead (`\n---\n## ` did not match the real `\n---\n\n## ` separator), so each set's last entry swallowed the following `---` separator, `## C-xx` heading and `Contrast:` line. 49 of the 50 set headings were lost in that one edit (only C-01, before the first entry, survived); no entry data was lost. This was caught by the post-edit count check (headings 1 instead of 50) before the report was written. All 49 headings + contrast lines were restored from the original text read at the start of this task, with the C-17 and C-41 contrast lines updated to match the two replacements, and the 2-image notes added for C-25/C-41. Restoration was verified: 50 headings, 50 `Contrast:` lines, 50 separators, 148 entries, and a field-by-field diff of all 146 untouched entries against the pre-FIX parse shows zero differences. The file on disk now passes every count above.
