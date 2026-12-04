STATUS — Wed 2 Dec. 15h total, freeze Hour 12.
M4 (C8) Materials step (branch `track-c/m4-materials`, cache tag C8, [REPO ONLY]): in `docs/app/` and `docs/config/`. New config: `materials.json` (6 floors, 6 walls, hex colours), `inspiration.json` (8 cards), `ready-prompts.json` (8 prompts). Scenes get an optional `finishes: { floor, wall }` (scene version stays 1, ids validated, changes through `updateScene`; sample presets: Apartment oak + warm white, Villa dark stone + charcoal; Make my own copy copies them). Materials step: library with four tabs (Inspiration, Furniture, Materials, Ready Prompts), read-only room preview, Applied finishes with Clear. Inspiration choices (Love / Like / Not for me) are saved per project in `inspiration`. Furniture Add to room uses the sticker function. Ready Prompts Copy uses the clipboard if present, else shows the text selected. Samples and rooms without a size are disabled with a message. Plan 2D, Build 2D and Build 3D use the finish colours through pure functions in `finishes.js`. Not built: walls, Undo, templates, chat, styling. Tests: 1480 of 1480 pass (1404 + 76 new in 20 files). No browser test was run. `old-flow.html` keeps `?v=fix-look-2`.
M3 (C5 + C6) wiring tests, scene model + stickers, Build step (branch `track-c/m3-scene-build`, cache tag C6, [REPO ONLY]): in `docs/app/` and `docs/config/`. Part 0: `app.js` is now run by tests against a small stand-in page built from the real `docs/app.html` (`test/helpers/stub-dom.js`, no change to `app.js` needed); it found one real bug in the first drag code (fixed). Scene model: `docs/app/scene.js` (`validateScene`, grid snap, clamp, pure changes); one scene per room at `project.scenes[room]`, all changes through the store's `updateScene` (one hook for a later Undo); `docs/config/stickers.json` (13 box stickers); preset scenes for the four sample rooms in `docs/config/sample-scenes.json`; Make my own copy now copies them. Plan: stickers region lists the room's stickers (click = room centre, pointer drag = drop point, 0.1 m grid); items drawn as labelled rectangles; move by drag, select, Rotate 90 and Delete (buttons and keys); Save size clamps items in (an item bigger than the new room stops the save); samples are read-only. Build: 2D | 3D toggle, Back to Plan, read-only 2D, 3D as inline SVG from `docs/app/iso.js` (no library), Rotate left/right and drag, Expand/Collapse from `docs/config/build-view.json` (40 and 65). Materials is still an empty frame. Not built (later): walls, doors, windows, Undo, Save as Template, Export, real shapes, colours. Tests: 1404 of 1404 pass (1257 before, plus 147: 146 tests in 26 files and the helper file, which the runner counts as one). No browser test was run: pointer drag, touch, focus and the real look of the SVG are untested. `old-flow.html` keeps `?v=fix-look-2`.
M2 (C3 + C4) samples fix, Plan frame, room form (branch `track-c/m2-plan-frame`, cache tag C4, [REPO ONLY]): in `docs/app/` and `docs/config/`. `#/projects` has two sections: Your projects (stored only; "No projects yet" and Create when empty) and Sample projects (Apartment, Villa: "Sample" label, Open, Make my own copy, no Delete). The copy is a stored project "Copy of <name>" with the same rooms and sizes and empty scenes. Samples are never stored or counted. The workspace shows "Sample project" for samples. Plan step: room switch (the project's rooms only), then three regions side by side (`data-region` stickers, plan2d, properties); left and right panels collapse. Room form: Width, Length, Height, Save size; limits in `docs/config/room-limits.json`; inline errors block saving; "Waiting for size" until saved, then "Size saved" and an inline SVG rectangle labelled "W × L m". Sizes live in `roomSizes` on the project (per room, kept after reload); samples have fixed sizes and a disabled form. The scenes field and any scene schema are untouched. Tests: 1257 of 1257 pass (1190 + 67 new in 16 files). Not checked: any of it in a real browser (form focus, panel buttons, SVG scaling, the side-by-side layout). `old-flow.html` keeps `?v=fix-look-2`.
M1 (C2) project store + Create flow (branch `track-c/m1-project-store`, cache tag C2, [REPO ONLY]): in `docs/app/`, `project-store.js` gives create, list, get and remove, saved in this browser under `dfy.projects.v1` (in memory if storage is missing or refuses). Home follows the store: no projects shows "Create your first project"; one or more shows "Create a project" and a "Your projects" list. The card opens the form at `#/projects?new` (name required, trimmed, max 60; Living and Bedroom, at least one; inline errors; success goes to `#/project/<id>`). `#/projects` lists stored projects with Delete and an inline "Delete? Yes / No". `#/project/<id>` shows that project's rooms only. An unknown id shows "Project not found". The sample is static under `sample-living` and is never stored. Apartment and Villa stay routable but are never listed, stored or deleted (to remove in polish). No scene schema, no CSS, no network. Tests: 1190 of 1190 pass (1148 + 42 new in 13 files). Not checked: any of it in a real browser (form, delete question, focus). `old-flow.html` keeps `?v=fix-look-2`.
C1 layout shell (branch `track-c/c1-layout-shell`, cache tag C1-layout-shell-v1, [REPO ONLY]): in `docs/app/`, Home (`#/home`) has a top nav (Profile | Projects | Settings, the first and last are placeholder pages with a title), two cards (Start your profile; Create your first project, or Create a project once a saved list is given) and the link "Open sample Living project" (the landing page link was renamed from "Try the sample" and now opens Apartment, Living). The workspace (`#/workspace/<id>/<room>`) steps come from `docs/config/steps.json`: Plan | Build | Materials, one empty frame visible at a time. The chat is a dock with a button at the bottom-right of the workspace, closed at the start, on every step. `#/project/<id>` (Project folder) is unchanged. Rooms: Living and Bedroom only. Tests: 1140 of 1140 pass (1121 + 19 new in 8 files). Not checked: how any of it looks in a real browser; nothing saves a project yet, so the returning state (Your projects list) is only reachable in tests. The page links keep the `?v=B4` tag because the existing B1 to B4 tests pin it; C1-layout-shell-v1 is the name of this change.
Done: PR 38 merged. PR 36 closed (ignore). Category B merged: PRs 40, 41, 42, 43.
Now: Category B fix (flow and mic) done, pending merge (branch `cat-b-fix-flow-mic`). Categories C, D, E, F, G: not started.
Demo: the shell (`docs/app.html`) is the app. "Try the sample" on the landing page opens it at Projects (Apartment + Villa), Living + Bedroom only. "Start my own project" shows "Roadmap — not in this demo" and opens nothing. The old sample flow is kept as `docs/old-flow.html` (its tests still run) but is not linked from the landing page.
Mic: heard words go into the chat text box (editable, not sent). A status line shows "Listening...", "Mic not available, please type", or a plain reason. Not checked with a real microphone.
Skills Brain (Category B, branch `cat-b/skills-brain`, cache tag DFY-B-K2): `Knowledge/INDEX.md` lists the six knowledge areas with their real paths. `agents/skills-brain.md` and `src/agents/skillsBrain.js` give the Interior Design, Architecture and Reviewer agents one shared, read-only knowledge layer (local files only, no building rules or numbers, never reads a `rules` folder). One quiz template and 9 static quizzes (1 general, 6 category, 2 particular: living, bedroom) are in `Knowledge/3-quizzes/`, 6 questions each, every question citing its source file. One new steering file, `.kiro/steering/designforyou-knowledge.md`. Tests: 1121 of 1121 pass. Not checked: whether the questions read well to a real user, and the quizzes are not shown in any screen yet.
Open (not locked): ribbon tabs, project steps, agent placement, approval styles (to be designed in Category C), skills, brands, Ready Prompts wording.
Design tokens done. Next: Category B Structure / Layout. C-G not started.
Done: PR 38 merged. PR 36 closed (ignore). Category B merged: PRs 40 to 46. Design tokens (look and feel only): branch `design/design-tokens-only`, pending merge.
Look: one token file `docs/tokens.css` (was `theme.css`). Dark: warm charcoal, soft warm white text, muted bronze accent. Light: cream, warm brown-black text, wood and stone accents. Calm wide headings, slow fade-and-rise on load, gentle hover, smooth scroll, all off for "reduce motion". Layout unchanged (checked in a headless browser against main). Spacing that would move boxes is listed in `KIRO_LOG.md` under "For Category B (layout)".
Demo: the shell (`docs/app.html`) is the app. "Try the sample" on the landing page opens it at Projects (Apartment + Villa), Living + Bedroom only. "Start my own project" shows "Roadmap — not in this demo" and opens nothing. The old sample flow is kept as `docs/old-flow.html` (its tests still run) but is not linked from the landing page. Live AI stays off; the honest banner is unchanged.
Mic: heard words go into the chat text box (editable, not sent). A status line shows "Listening...", "Mic not available, please type", or a plain reason. Not checked with a real microphone.
Open (not locked): layout (Category B), ribbon tabs, project steps, agent placement, approval styles (to be designed in Category C), skills, brands, Ready Prompts wording.
Not checked by the owner: the new look in a real browser (see the checklist in the pull request).

---

# Previous — kept for history
# Status

Last updated: 2 Dec 2026 (B3). Checked against the code, `KIRO_LOG.md` (Sessions 1 to 37) and a test run (1087 of 1087 pass).

## Deadline
4 Dec 2026, 10pm UK.

## Built and merged
- Project Brain: one shared record with owners, version history and a gatekeeper. Locked items are never overwritten.
- Eight-agent design team (Walls, Doors and windows, Floors and ceilings, Lighting and electrical, Furniture, Decor, Style, Reviewer) run in order by a Coordinator. A change to earlier work triggers a re-check of later work.
- Sample project that runs through the team with scripted answers, labelled as a sample.
- Browser app in `docs/`: intake screens, place-items screen with a plan, 3D room viewer, project summary page, settings page, project file download and open, dark and light themes.
- AI gate with a spending cap of zero, so AI is off.
- Two helper agents and two hooks in `.kiro/`.
- B1 (merged, pull request 41): app shell at `docs/app.html` with hash routes Home, Projects, Project folder, Workspace, a breadcrumb and six labelled placeholder boxes. The existing start page is unchanged. Tests: 1093 of 1093 pass.
- B2 (merged, pull request 42): ribbon (tabs from `docs/config/ribbon.json`, Show/Hide kept in the browser), steps bar (from `docs/config/steps.json`, click moves the highlight only), and an in-page Expand with X and Esc. Neutral names only (Tab 1 to 3, Step 1 to 5). Tests: 1100 of 1100 pass.
- B3 (merged, pull request 43): docked Chat / Ask panel (message list, text box, Send, Mic) that stays visible when the 2D/3D area is expanded; messages only echo, with the line "Chat answers come later" and a hidden empty "why" slot; typing always works, and the mic uses the browser's own speech recognition or shows "Mic not available, please type". The honest banner is at the top of `docs/app.html`, exact text. Tests: 1106 of 1106 pass.

**Category B: done and merged. Categories C, D, E, F and G: not started.**
- The latest merged work is pull request 38 (Session 37: Expand button, ribbon, larger 3D view, clearer shapes, settings, dark theme).

## Not built or not checked
- Not checked: how any page looks in a real browser (colours, spacing, layout at 1280 x 800 and on a phone, 3D shapes, shadows). Only automated tests have run. The checks to do by hand are in `.kiro/specs/workspace-fixes/acceptance-checklist.md`.
- Not checked: how `docs/app.html` looks and behaves in a real browser (layout, the fade, the back links, whether the 2D/3D area really grows when the ribbon is hidden, the 65% width, Expand, X and Esc, the chat beside the expanded view, the banner staying on screen).
- Not checked: the mic with a real microphone. In some browsers (Chrome) the browser itself may send speech to its own online service; the page makes no request of its own.
- Not checked: real keyboard and screen reader use, colour-blind viewing, a real file dialog and download.
- Not built: a "change the plan" demo where agents react and the 3D updates.
- Not built: visible agent activity on screen.
- Not built: live AI use.
- Not built: SketchUp, Revit or MCP connections. These are only planned as a short video clip, not part of the app.

## Agreed decisions
- AI is off.
- Locked is a minor tag, not a core feature.
- Never claim "first", or CAD or MCP features that are not built.
- Plans are "concept designs, not construction documents".
- The old build-shell-1 prompt was never sent.

## This week's plan
1. Screen layout.
2. A "change the plan" demo: the user changes the plan, agents react, the user confirms, and the 3D updates.
3. Visible agent activity and a better look.

## Next step
Agree the screen layout.
