# Demo honesty

Rules for anything a judge or visitor sees in the demo (`docs/app.html`). They apply to every change to `docs/app/`, `docs/config/`, the pages in `docs/` and the README.

## What the demo shows
- At most 3 visible controls in each step of the demo flow: the one the person needs now and at most two others. Anything else waits until it is needed.
- No placeholder text. Words such as "Placeholder", "built later" or "No walls yet" must not reach the screen. The hook in `.kiro/hooks/demo-honesty-check.json` flags them on save and before a commit.
- Never an empty first open. The first screen a person sees always has something to open: the sample on Home, the two samples on Projects.
- Never render dead UI. A control that does nothing, or only says it does nothing, is removed, not labelled.

## What we claim
Only claim what runs in the browser today:
- open a sample (Apartment or Villa),
- view the board (the room plan and its items),
- edit it in the browser (move, add, delete items),
- Undo (and Redo),
- copy a template ("Make my own copy", "Save as Template"),
- 2D / 3D,
- Walkthrough (the slow camera tour on Build 3D),
- Chat (local reply rules, no live AI).

## What we do not claim
- The 8 specialist roles (Coordinator, Construction, Services, Interior, Structure, Lighting, Budget, Reviewer) are defined in the repo, in `.kiro/agents/`. They are not live in the demo. Their badges only show one line worked out from the scene.
- Live AI is off for judging. No page makes a model call, and no text may say or suggest that one happens.

## Before you finish
- Run `npm test`.
- Run `node .kiro/hooks/demo-honesty-check.mjs --staged` and read every finding.
- If a rule above cannot be met, say so plainly in the reply instead of hiding it.
