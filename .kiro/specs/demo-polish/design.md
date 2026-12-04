# Design Document

## Overview

Small additions to the existing demo shell in `docs/app/`. Plain JavaScript modules and CSS, no new dependencies, no network. Two new files hold the ghost guide; the existing views, app wiring, store reset and style sheet get small edits.

## Architecture

```
docs/app/ghost.js        GHOST strings + ghostLine / emptyHtml / copiedHtml (pure HTML text, escaped)
docs/app/ghost-store.js  isEmptyDismissed / dismissEmpty / clearGhostMemory (localStorage key dfy.ghost.v1)
docs/app/views.js        renders ghost-home, ghost-board, the empty line, the copy line; data-project="villa" on the board
docs/app/app.js          Dismiss click, copy -> stay on Projects, Undo -> top bar note
docs/app/project-store.js resetAll() also calls clearGhostMemory()
docs/app/app.css         .ghost-line, the Villa ring, the heading outline rule
docs/tokens.css          --ghost-amber in each theme
```

## Components and Interfaces

### ghost.js
- `GHOST`: `home`, `board`, `undo`, `copy`, `copyButton`, `empty`, `emptyPlain`, `dismiss`.
- `ghostLine(id, text)`: `<p class="ghost-line" id="…">…</p>`.
- `emptyHtml(dismissed)`: the ghost empty line with a Dismiss button (`data-act="ghost-dismiss"`, id `ghost-dismiss`), or the plain "No projects yet." Both keep the id `no-projects`.
- `copiedHtml(href)`: the copy line in `#ghost-copy` (`role="status"`) with the link `#open-copy`.

### ghost-store.js
- `GHOST_KEY = 'dfy.ghost.v1'`. The `dfy.` prefix means "Reset demo data" (`resetAll` in `project-store.js`) removes it.
- Every storage access is in try/catch; a memory flag is the fallback.

### Wiring (app.js)
- `copySample(id)`: on success sets `ui.copied` to the new id and redraws Projects with focus on `#open-copy` (it used to route straight to the copy).
- `projectsClick`: `ghost-dismiss` calls `dismissEmpty()` and redraws with focus on `#create-project`.
- `afterHistory`: sets `state.topNote` to `GHOST.undo` after Undo and clears it after Redo. The note shows in the existing `#topbar-status`.

### Dead UI removed
- Mic: `MIC_NOTE`, `MIC_LABEL`, `micNote`, the `mic-note` action, the button and the note paragraph, and their CSS.
- Ribbon toggle: the `.ws-tools` toolbar and its button are gone. The ribbon section stays in the page with `hidden` (and `inert` while the view is expanded), and the grid always has `data-ribbon="hidden"`, which already gives the freed height to the view.

### Heading outline
`#screen-heading:focus, #screen-heading:focus-visible { outline: none; }` in `app.css`, right after the global `:focus-visible` rule. The heading still receives focus on load (for screen readers); only its outline is hidden.

## Data Models

`dfy.ghost.v1` holds `{ "emptyDismissed": true }` once dismissed. No other data is added.

## Error Handling

Storage read or write errors fall back to memory. A missing element is never assumed: focus targets are looked up and skipped if absent (existing `redraw` behaviour).

## Testing Strategy

- `npm test` (Node test runner). Existing tests that pinned the old copy flow, the Mic, the ribbon toggle and the old screen text were updated; the layout snapshot `test/fixtures/layout-main.json` was regenerated and checked to differ only by the ghost lines, the removed Mic and the removed ribbon toggle.
- Browser check with Playwright on Home, Projects, Apartment, Villa and Settings: no console errors, heading outline `none`, Tab shows a solid ring on the first control, and the dismiss, Reset, copy, Undo and Villa ring flows.
