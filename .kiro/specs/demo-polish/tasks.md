# Implementation Plan

- [x] 1. Remove the Mic placeholder from the chat
  - Remove `MIC_NOTE`, `MIC_LABEL`, `micNote` and the `mic-note` action from `chat.js`, `workspace-state.js`, `views.js` and `app.js`, and the `.chat-mic` / `#chat-mic-note` CSS.
  - Remove the two Mic-only test files and update the tests that listed the Mic.
  - _Requirements: 7.1_

- [x] 2. Remove the placeholder ribbon toggle
  - Drop the `.ws-tools` toolbar and its "Hide ribbon" / "Show ribbon" button; keep the ribbon section `hidden` and the grid `data-ribbon="hidden"`.
  - Update the tests that clicked the toggle to redraw with the Chat toggle instead, and replace the toggle test with one that checks the ribbon is never shown.
  - _Requirements: 7.2, 7.3_

- [x] 3. Add the ghost lines and store
  - Create `docs/app/ghost.js` (the fixed lines and HTML helpers) and `docs/app/ghost-store.js` (`dfy.ghost.v1`).
  - Render `ghost-home` on Home and `ghost-board` on every board.
  - _Requirements: 1.1, 2.1_

- [x] 4. Wire Undo, copy and the empty Projects line
  - Undo sets the top bar note "Undone. I saw nothing."; Redo clears it.
  - "Make my own copy" stays on Projects and shows the copy line with "Open my copy".
  - The empty line has Dismiss, saved in `dfy.ghost.v1`; `resetAll` clears the ghost memory so Reset brings the line back.
  - _Requirements: 3.1, 3.2, 4.1, 4.2, 5.1, 5.2, 5.3, 5.4, 5.5_

- [x] 5. Amber ring on the Villa
  - Add `--ghost-amber` to each theme in `docs/tokens.css` and list it as a decoration colour in the contrast test.
  - Mark the Villa board with `data-project="villa"` and style its selected item with the token.
  - _Requirements: 6.1, 6.2_

- [x] 6. Hide the focus outline on the page heading
  - Add `#screen-heading:focus, #screen-heading:focus-visible { outline: none; }`; leave the button, link and input rings unchanged.
  - _Requirements: 8.1, 8.2, 8.3_

- [x] 7. Update the snapshots and the storage allow-lists
  - Add `ghost-store.js` to the storage allow-lists in the privacy and no-network tests.
  - Regenerate `test/fixtures/layout-main.json` and strip the ghost lines in the text-baseline tests.
  - _Requirements: 1.1, 2.1, 5.1, 7.1, 7.2_

- [x] 8. Verify
  - `npm test` passes in full.
  - A Playwright run over Home, Projects, Apartment, Villa and Settings shows no console errors and confirms each flow above.
  - _Requirements: 1–8_
