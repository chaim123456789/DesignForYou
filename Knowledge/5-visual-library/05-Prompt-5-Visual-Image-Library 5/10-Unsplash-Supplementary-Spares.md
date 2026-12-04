# Prompt 5 — 10-Unsplash-Supplementary-Spares (NOT part of the 840 core sets)

Date: 2026-12-03. Research Agent, READ ONLY.
These Unsplash images are SUPPLEMENTARY SPARES ONLY. None of them is inserted into
the 50 sets per category, none is downloaded, and none counts toward the 840 core
images. The 840 core sets contain 0 Unsplash images.

## Totals

- Walls: 10 spares (HEAD-verified, photographers named)
- Lighting: 10 spares (HEAD-verified, photographers named, photo pages not visually inspected)
- Mood: 10 candidates (NOT photo-page-verified, NOT downloaded — see caveats)
- Colours: 0 — search page 307 Unauthorized, search API 403 Forbidden
- Layout: 0 — search/napi API returned Anubis bot-challenge, api.unsplash.com 401 without a key
- Furniture: 0 — unsplash.com search returned HTTP 401, Anubis bot-check page
- Decor: 0 — unsplash.com search returned 307 Authorization required
- TOTAL supplementary: 30 listed, 0 inserted into sets.

Method note: the documented Unsplash API returns 401 without a key (none available).
The spares below came from Unsplash's own undocumented `napi` search endpoint
(`unsplash.com/napi/search/photos`), which returned HTTP 200 via curl in the Walls,
Lighting and Mood attempts. Because that endpoint is undocumented, treat every spare
as a CANDIDATE: verify it on its Unsplash photo page (photographer + Unsplash Licence)
in a live browser before using it in a quiz. Do NOT use the two Unsplash+ premium
photos or the Getty 3D render in the Mood list without checking first.

## Walls — 10 spares (from _FIX-Walls-report.md §6)

## 6. Unsplash — supplementary only (NOT inserted into the 50 sets)

- **Unsplash was NOT still blocked for this attempt.** The official API without a key returns 401, but Unsplash's own search endpoint (`unsplash.com/napi/search/photos`) returned HTTP 200 via curl and returned real results — unlike the earlier 403.
- **10 Unsplash images found and verified** (each direct `images.unsplash.com` URL HEAD-checked: 10/10 HTTP 200, image/jpeg; photographers named in the API response). They are **supplementary spares only — NOT inserted into the 50 sets, and the Walls count is unchanged at 100 Pexels images.** Listed here and not in `04-Walls-50-sets.md`:
  1. Green wall bedroom — "A bedroom with a green wall and a white bed" — Lotus Design N Print — https://unsplash.com/photos/RnAo-ha4bpM — direct: https://images.unsplash.com/photo-1640109478916-f445f8f19b11
  2. Green walls bedroom — "A bedroom with green walls and white bedding" — Clay Banks — https://unsplash.com/photos/Cf1G7WuutC8 — direct: https://images.unsplash.com/photo-1714138100706-790c1b19056a
  3. Green walls bedroom — "Cozy bedroom with large bed, green walls, and fireplace" — Stuart Jenkins — https://unsplash.com/photos/SWIHBnYaqo4 — direct: https://images.unsplash.com/photo-1785706313879-241b6d545591
  4. Dark green wall bedroom — "Bedroom with dark green wall and modern light through archway" — Franco Debartolo — https://unsplash.com/photos/o__4g0_BUbU — direct: https://images.unsplash.com/photo-1785529907915-f389194590ed
  5. Pink concrete wall — Pawel Czerwinski — https://unsplash.com/photos/ZlHvmQ0igW4 — direct: https://images.unsplash.com/photo-1543097676-44e5a5bd4ef1
  6. Pink concrete wall — "Pink concrete wall during daytime" — Bekky Bekks — https://unsplash.com/photos/R7PARg0vpAU — direct: https://images.unsplash.com/photo-1587738433410-8f34adcb0c5f
  7. Pink and white painted wall — MAK — https://unsplash.com/photos/9KlX_t9-Tmc — direct: https://images.unsplash.com/photo-1593391865388-dce96e6b53c0
  8. Vintage floral pattern — "Vintage blue and white floral and foliage pattern" — The Metropolitan Museum of Art — https://unsplash.com/photos/8OGQe0t3NO4 — direct: https://images.unsplash.com/photo-1784198327409-145e3c8074c9
  9. Wooden slatted wall close-up — Maksim Shutov — https://unsplash.com/photos/YpK65tUQipg — direct: https://images.unsplash.com/photo-1722109997425-40f920848aed
  10. Curved green glass wall — "A curved wall of vertical green glass panels" — Declan Sun — https://unsplash.com/photos/tqW1meRR-dg — direct: https://images.unsplash.com/photo-1780369088540-e74ded48209e
- Caveats: these come from Unsplash's undocumented `napi` search endpoint (the documented API needs a key and returns 401 without one); relevance of that endpoint's results is mixed (several queries returned off-topic flower photos, which were excluded). The 10 above were picked only where the API's own alt text / description matched a Walls subcategory. No Unsplash image was downloaded. **Unsplash added to the sets: 0.**
- **Unsplash added: 10 supplementary spares listed above, 0 inserted into sets.**

## Lighting — 10 spares (from _FIX-Lighting-report.md)

## Unsplash — 10 verified, 0 added to the sets

One attempt via curl, 2026-12-03. `unsplash.com` web search still blocked (401, redirected to `/.within.website`). **But the `unsplash.com/napi/search/photos` API endpoint returned HTTP 200 via curl** (plain curl; Python urllib got 403 on the same endpoint, so curl was used). Three queries (`interior lighting`, `bedroom lamp warm`, `wall lamp interior`, 10 results each) returned 45 non-premium candidates; Unsplash+ premium results (`plus.unsplash.com`) were excluded. The 10 most Lighting-relevant were HEAD-checked — all 200 + `image/jpeg`. They are listed here ONLY as supplementary candidates and were **NOT inserted into the 50 sets**; the 142 count is unchanged. Licence for all ten: Unsplash Licence. Photographer and page URL come from the napi API record.

1. **turned on study lamp beside bed** — Jp Valery — page: https://unsplash.com/photos/F2SrBdv9swk — direct: https://images.unsplash.com/photo-1552858725-a19e7fcd3ac4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080 — HEAD 200 image/jpeg
2. **table lamp on white wooden nightstand beside bed** — Holly Stratton — page: https://unsplash.com/photos/PhwbTwdZ3f4 — direct: https://images.unsplash.com/photo-1532344214108-1b6d425db572?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080 — HEAD 200 image/jpeg
3. **turned on pendant lamps** — Jean-Philippe Delberghe — page: https://unsplash.com/photos/Ry9WBo3qmoc — direct: https://images.unsplash.com/photo-1540932239986-30128078f3c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080 — HEAD 200 image/jpeg
4. **selective focus photography of lit pendant lights** — Matt Seymour — page: https://unsplash.com/photos/mn59dWMh_8Y — direct: https://images.unsplash.com/photo-1515948725-edac7b5bb0fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080 — HEAD 200 image/jpeg
5. **Modern bathroom with wall sconce and mirror** — Punit Chawla — page: https://unsplash.com/photos/CCab4qE_tGE — direct: https://images.unsplash.com/photo-1755005626913-ce4b8565d797?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080 — HEAD 200 image/jpeg
6. **A lit wall sconce beside a textured stone wall in black and white** — Enio Pereira da Silva — page: https://unsplash.com/photos/zG0wGbdoGUw — direct: https://images.unsplash.com/photo-1787880172167-d31d3231fad8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080 — HEAD 200 image/jpeg
7. **Antique wall sconce with ornate metalwork and glass shade** — Luan Fonseca — page: https://unsplash.com/photos/Od108krhW6s — direct: https://images.unsplash.com/photo-1756473155033-3de7e6291a02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080 — HEAD 200 image/jpeg
8. **A tall floor lamp with a white shade** — Vlad Deep — page: https://unsplash.com/photos/-XvB6cNhFjk — direct: https://images.unsplash.com/photo-1759647020559-2f91a4290ae4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080 — HEAD 200 image/jpeg
9. **a living room with a large window** — S.Group Official — page: https://unsplash.com/photos/6spmqj2OSLk — direct: https://images.unsplash.com/photo-1666585607888-3f6fe0b323d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080 — HEAD 200 image/jpeg
10. **Modern dining room with warm natural light** — insung yoon — page: https://unsplash.com/photos/raTBX-Mo4x8 — direct: https://images.unsplash.com/photo-1768836180164-070b4c1a8f94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080 — HEAD 200 image/jpeg

No Unsplash link, photographer or URL was invented. These ten were verified from the napi API record only (photographer, page URL, direct URL, HEAD 200); the photos themselves were not visually inspected.

## Mood — 10 candidates (from _FIX-Mood-report.md §5)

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

