# Acceptance checklist: Workspace fixes

Written on 2026-12-01, branch `fix-look-2`. Key (the same as the other checklists):
- **Passed**: a named automated test proves it. Test names are in backticks and are the exact names in `test/`. `node test-helpers/check-checklist.js .kiro/specs/workspace-fixes/acceptance-checklist.md` matches every quoted name against the test files.
- **Unverified: pending owner check**: only a person can judge it (a real browser, a real phone, a real keyboard, how it looks). It is never counted as Passed.

What the tests cannot see: they run the real page scripts on a stand-in page (`test-helpers/fake-page.js`) with a renderer that draws nothing, and they read `docs/index.html`, `docs/theme.css` and `docs/styles.css` as text. They cannot show how anything looks, the real layout at a real width, a real file dialog or download, or a real keyboard. The numbers for the 70% width are worked out from the sizes in the theme file, not measured in a browser.

## Step 0
| # | Status | Proof |
|---|---|---|
| 0.1 | Passed | `vision.md` holds the positioning sentence, the two "never claim" rules and "concept designs, not construction documents" (read the file; the README repeats the sentence and the Project summary says the last one). |
| 0.2 | Passed | `F0: every page file carries the cache tag fix-look-2, and no page file still carries the old tag` |

## R1. Expand
| # | Status | Proof |
|---|---|---|
| 1.1 | Passed | `F1: the top bar button says "Expand", the word "Full screen" is gone, and no page script asks the browser for full screen` |
| 1.2 | Passed | `F1: Expand fills the browser tab with the 3D panel (a layout change); "Close expanded view" and the Escape key put it back`; `F1: Expand from another page goes back to the Project page, and leaving the result closes it`; `F1: the stylesheet makes the expanded panel cover the whole page area (a layout rule), and it never uses the browser's full screen` |
| 1.3 | Passed | `F1: while expanded, the views, the layer toggles, the details and the history slider are still in reach and work, even if the ribbon was collapsed` |
| 1.x | Unverified: pending owner check | P1 below |

## R2. Ribbon
| # | Status | Proof |
|---|---|---|
| 2.1 | Passed | `F2: the ribbon is a thin toolbar above the 3D view with three groups: Views, Layers and Details, with the words the owner named`; `F2: the floor buttons use the short words (Ground, Upper) for the sample's floors, and keep a visitor's own floor names` |
| 2.2 | Passed | `F2: "Hide ribbon" and "Show ribbon" collapse and expand the ribbon, and the choice is remembered in this browser (and only there)` |
| 2.3 | Passed | `F2: every control in the ribbon does something: each button and box has a listener, and each one changes the page`; `F2: no button on the page does nothing: every button in the page has a click listener once the workspace is open`; `F2: the details open by themselves when an item is chosen (here from the clash list), and the panel floats over the 3D view` |

## R3. Size
| # | Status | Proof |
|---|---|---|
| 3.1 | Passed (arithmetic from the theme, not measured) | `F3: on a desktop the 3D view gets at least 70% of the width: the rail and the slim agent strip are all that sit beside it, and the panels float over it` (prints the share at 1280 px) |
| 3.2 | Passed (from the style rules) | `F3: the 3D view takes nearly the full height: only a slim head and the thin ribbon sit above it, and the instructions are in the details panel` |
| 3.3 | Passed | `F3: panels scroll inside themselves: the details panel, the strip, the pages and the project area scroll; the page itself does not`; `L3: the slim strip on the right lists the eight agents, each with its badge and what it is doing now; nothing else` |
| 3.x | Unverified: pending owner check | P2 below |

## R4. Legible 3D
| # | Status | Proof |
|---|---|---|
| 4.1 | Passed (shapes as data and as objects handed to Three.js) | `F4: every piece the place screen offers has a shape, and every part stays inside its footprint, whichever way it is turned`; `F4: a sofa has a back and two arms; an armchair has the same parts, squarer`; `F4: a bed has a headboard taller than the mattress and pillows on the mattress at the head; a single bed has one pillow`; `F4: a dining table has a top on four legs, with chairs on its long sides that tuck under it; a coffee table is low with a shelf`; `F4: a wardrobe is tall with a door line and handles; kitchen units have a base, a worktop and a door line every 60 cm; a bath is hollow with a tap`; `F4: a toilet has a cistern behind a bowl; a basin has a pedestal under a bowl with a tap`; `F4: the place screen offers the new types, each with a start name and size` |
| 4.2 | Passed | `F4: a door has a frame (two sides and a top) and a leaf; a window has a frame and a pane of glass that is see-through`; `F4: in the 3D view window glass is tinted with the theme's glass colour, see-through and casts no shadow; the frame is solid`; `F4: on the plan a door shows its swing: an open leaf and a quarter-circle arc into the room, from the hinge, for every wall`; `F4: the plan draws the swing for a door and for nothing else, as decoration the screen reader skips` |
| 4.3 | Passed | `F4: the floor patterns are drawn in code: boards with grain and staggered seams, tiles with grout, the same every time, with only the colours given`; `F4: wet and hard-wearing rooms get tiles and the others get boards`; `F4: in the 3D view each floor has its pattern on the top of its slab: tiles in the Kitchen and Bathroom, boards elsewhere, repeating at a fixed size`; `F4: if the page cannot draw a floor picture, the floors are plain and nothing breaks`; `F4: the floor colours are in the theme for both modes, and the picture is drawn again with the new colours when the theme changes`; `F4: no file is read for a floor: the picture code has no image, fetch, address or colour of its own` |
| 4.4 | Passed | `F4: the light is warm and the shadows are soft: a warm light from the theme casts blurred shadows, and the renderer draws the filtered (soft) kind`; `F4: both theme skies are warm (red at least as strong as blue)` |
| 4.5 | Passed | `build-viewer-3 labels: by default only blocks in a clash have a visible label`; `build-viewer-3 labels: the block under the mouse shows a label, and loses it when the mouse leaves`; `build-viewer-3 labels: the selected block shows a label until the panel is closed`; `build-viewer-3 labels: room names and floor names are hidden by default, a room name shows while the mouse is over its floor, a floor name when only that floor is shown` |
| 4.x | Unverified: pending owner check | P3 below |

## R5. Settings page
| # | Status | Proof |
|---|---|---|
| 5.1 | Passed | `F5: the Settings page has five groups in this order: Appearance, Units, Region, Agents and Data`; `F5: the Agents page points to Settings, and its button opens the Settings page` |
| 5.2 | Passed | `F5: the theme choice is in Appearance and works as before`; `F5: text size: three choices, the page root says which, the choice is kept and applied when the page opens`; `F5: reduce motion: a check box that switches animation off, kept in this browser and applied when the page opens` |
| 5.3 | Passed | `F5: units and region: two choices each, kept in this browser, ignored when they are not a choice`; `F5: units and region change what the page shows: lengths, spellings and the date order` |
| 5.4 | Passed | `F5: the agent levels still work from the Settings page, and are kept in this browser only`; the `L5:` tests in `test/look-settings.test.js` (for example `L5: "Always ask me" asks for everything, even a clean proposal`) pass unchanged |
| 5.5 | Passed | `F5: "Reset everything" forgets every choice this browser kept and puts the page back to its start; the project is untouched`; `F5: the settings keep nothing about a project: with a project entered, only the three named keys are ever written` |

## R6. Project page
| # | Status | Proof |
|---|---|---|
| 6.1 | Passed | `F6: the Project page has a "Project summary" view beside the steps, with the name, the floors and rooms, the agents, the history and the file buttons`; `F6: for the sample the summary shows its name, both floors with every room and its size, the eight agents done, and the 40-step history`; `F6: an own project is summarised as it is entered; after the run the history lists every change; the agents say what they did`; `F6: the summary follows Units and Region: feet and inches when imperial is chosen` |
| 6.2 | Passed | `F6: "Download project as a file" makes a JSON file in the browser (a Blob and a download link), with no network call`; `F6: a project file never holds images, and writing then reading gives the same project back (ids aside)` |
| 6.3 | Passed | `F6: "Open a project file" replaces the project with the file's, shows the first step, and says images are not in the file`; `F6: a file that is not a project, or that breaks a limit, is refused with a plain sentence and changes nothing`; `F6: a bad file leaves the project exactly as it was and says why, in the page (not only in the console)` |
| 6.4 | Passed | `F6: the project file code never sends anything: no fetch, no address, no storage; the only web request of the page is the sample file` |
| 6.x | Unverified: pending owner check | P4 below |

## R7. Dark theme
| # | Status | Proof |
|---|---|---|
| 7.1 | Passed (numbers) | `F7: the dark page is near-black, and the surfaces step up in lightness a little at a time, so depth comes from tone and not from heavy boxes`; `F7: lines are hairlines: one pixel wide in the theme, and every box (panel, card, ribbon, bars, rail, strip) uses that width and the hairline colour` |
| 7.2 | Passed (numbers) | `F7: one restrained accent colour: the accent is a soft, low-saturation blue, and everything that stands out as "chosen" uses it`; `F7: the type scale is clear and in the theme: body, h3, lead, h2, h1 and the hero grow in that order, and no size is smaller than the body`; `F7: spacing is generous: panels, pages and the ribbon use the larger steps of the spacing scale`; `F7: depth is subtle and in the theme: soft shadows for panels, cards, the ribbon and the details panel, in both themes, written once` |
| 7.3 | Passed | `F7: every value of the look is in the theme file: the stylesheet has no colour, no shadow, no size and no time of its own`; `F7: the light mode stays good: it has the same names as the dark mode, its text reaches the contrast limits, and its accent is a darker blue`; `Task 12 accessibility: every text colour pair reaches 4.5 to 1 and every border and focus colour reaches 3 to 1, in the dark and the light theme (numbers printed)` |
| 7.x | Unverified: pending owner check | P5 below |

## Unchanged on purpose
`test/gatekeeper.test.js`, `test/team-brain.test.js`, `test/team-coordinator.test.js` and `test/lock-guard-gaps.test.js` are not edited. The protected setup steps and the red error message are covered by the `L3: if a workspace file cannot load (each of shell.js, agents-page.js, settings.js and store.js in turn), the red message names the step and the project steps still work` (it now also breaks the new workspace files `settings-page.js`, `project-page.js`, `project-file.js` and `agent-status.js` in turn) and `fix-viewer-1: CSS: the red message is visible when shown and hidden when not`.

## Pending owner check (the published page, with a real browser)
- **P1. Expand.** Open the sample. Click "Expand" in the top bar. The 3D view should fill the whole browser tab (only the two thin label lines stay), the ribbon should be at the top of it, and a "Close expanded view" button should show. Layers, Views and "Show details" should work. Press Escape: everything returns. The browser must not go full screen.
- **P2. Size.** On a laptop screen the 3D view should look like almost the whole workspace, the strip of eight badges on the right should be narrow (point at a badge to see its name and state), and nothing should make the page itself scroll. Open "Show details": a panel floats over the right of the 3D view and scrolls inside itself.
- **P3. Legible 3D.** Place a sofa, armchair, bed, dining table, coffee table, wardrobe, kitchen unit, bath, toilet, basin, door and window in your own project, run the team, and look at the result. Do they read as what they are? Floors should show boards (living areas) and tiles (kitchen, bathroom, hall). Shadows should be soft and the light warm. Labels should only show when you point at something, select it, or for clashes. On the "Place" step, a door should show a dashed quarter-circle swing.
- **P4. Project summary.** On the Project page choose "Project summary". Download a file, then reload the page and open it. Check the file in a text editor: no images, no personal data.
- **P5. The dark and light look.** Does the dark page feel calm and premium: near-black, thin lines, one soft blue accent? Is the light page still clear? Try Settings: text size, reduce motion, units and region.
- **P6. Phone.** On a phone the rail becomes tabs; the result still has 3D view, Details and Report tabs. The details-panel button is hidden there.
