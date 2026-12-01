# Requirements: Workspace fixes

Branch `fix-look-2`, requested by the owner on 2026-12-01. Follows `look-and-feel` (merged to `main`, KIRO_LOG Session 36). It repairs what the first look did not get right and adds a Project page and more settings.

## Words used
- **Expanded view**: the 3D panel fills the whole browser tab (a layout change). It is not the browser's or the computer's full screen.
- **Ribbon**: a thin toolbar above the 3D view with three groups: Views, Layers, Details.
- **Concept design**: a draft for professional review. Plans are "concept designs, not construction documents".

## Rules for every requirement
- The gatekeeper, the owners and the Locked rules are unchanged. The protected setup steps and the red error message stay.
- Plain JavaScript and CSS, no installs, no network, no outside images or fonts, no new files that need loading from outside.
- Everything the page keeps is kept in this browser only, in `docs/workspace/store.js`. A project file never leaves the browser.
- Every page file carries the cache tag `fix-look-2`.

## R1. Expand
1. The "Full screen" button is renamed "Expand". It never calls the browser's full screen.
2. Expanded: the 3D panel fills the whole browser tab. A visible "Close expanded view" button and the Escape key close it.
3. The ribbon (views, layers, details), the version slider and the details panel stay usable while expanded.

## R2. Ribbon
1. A thin toolbar above the 3D view with groups Views (Both floors, Ground, Upper, Reset view), Layers (the six existing toggles) and Details (show or hide).
2. "Show ribbon" / "Hide ribbon" collapses and expands it. The choice is remembered in this browser.
3. No control remains that does nothing.

## R3. Size
On a desktop width the 3D view gets at least 70% of the width and nearly the full height. The agent strip is slim. Panels scroll inside themselves.

## R4. Legible 3D
Recognisable shapes built in code: sofa (back, arms), armchair, bed (headboard, pillows), dining table with chairs, coffee table, wardrobe, kitchen units with worktop, bath, toilet, basin; doors with a frame and a swing arc on the plan; windows with a frame and tinted glass. Floors have generated patterns (wood grain, tile) drawn on a canvas, soft shadows and warm light. Labels show only on hover, on selection and for clashes.

## R5. Settings page
Groups: Appearance (theme, text size, reduce motion), Units (metric or imperial), Region (UK or US), Agents (the existing levels), Data (reset everything). Saved in this browser only.

## R6. Project page
Summary of the name, floors, rooms with sizes, each agent's status, the version history list, and the buttons "Download project as a file" and "Open a project file". The file never leaves the browser.

## R7. Dark theme
Near-black background, hairline borders instead of heavy boxes, one restrained accent colour, a clear type scale, generous spacing, subtle depth. Every value stays in `docs/theme.css`. The light mode stays good.

## R8. Honest wording
`vision.md` carries the positioning sentence. Nothing claims "first multi-agent design tool", or CAD or MCP features that are not built.
