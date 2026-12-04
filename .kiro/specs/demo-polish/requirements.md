# Requirements Document

## Introduction

Demo polish for the DesignForYou web demo (`docs/app.html`). It adds a light "ghost guide" (short fixed lines on Home, the board, Undo, copy and the empty Projects list), a soft amber ring on the selected item in the Villa sample, and removes two pieces of dead UI: the Mic button in the chat and the "Hide ribbon" / "Show ribbon" toggle (the ribbon only held placeholder tabs). The page heading no longer shows a focus outline when a screen loads. Nothing calls a network or a live AI model.

## Glossary

- **Board**: the workspace of one room (`#/workspace/<project>/<room>`): the room plan, its items, the steps Plan, Build and Materials.
- **Ghost line**: one of the fixed sentences in `docs/app/ghost.js`.
- **Sample**: the fixed projects Apartment and Villa in `docs/app/data.js`.
- **Reset demo data**: the button on the Settings page that removes every browser key starting with `dfy.`.

## Requirements

### Requirement 1: Ghost line on Home

**User Story:** As a first-time visitor, I want a short friendly line on Home, so that I know to pick a room.

#### Acceptance Criteria

1. WHEN the Home screen is shown THEN the app SHALL show the line "Boo. Pick a room — I'll haunt the details." under the tagline, with the id `ghost-home`.

### Requirement 2: Ghost line on the board

**User Story:** As a visitor on a board, I want to know that items can be changed and undone, so that I try editing.

#### Acceptance Criteria

1. WHEN a board is shown THEN the app SHALL show the line "Tap any item to change it. Changed your mind? Undo — I keep the receipts." under the heading, with the id `ghost-board`.

### Requirement 3: Ghost line after Undo

**User Story:** As a visitor who pressed Undo, I want a short confirmation, so that I know the change was taken back.

#### Acceptance Criteria

1. WHEN Undo succeeds (the Undo button or Ctrl/Cmd+Z) THEN the top bar status SHALL say "Undone. I saw nothing."
2. WHEN Redo succeeds THEN the top bar status SHALL be cleared.

### Requirement 4: Ghost line after copying a sample

**User Story:** As a visitor who made my own copy of a sample, I want to see that it worked and open it, so that I can start editing my copy.

#### Acceptance Criteria

1. WHEN "Make my own copy" succeeds on the Projects page THEN the app SHALL stay on Projects and show "It's yours now. No refunds from the afterlife." with an "Open my copy" button (id `open-copy`) that links to the new project.
2. WHEN the line is shown THEN focus SHALL move to "Open my copy".

### Requirement 5: Empty Projects line with dismiss

**User Story:** As a visitor with no projects, I want a friendly empty-state line that I can dismiss, so that it does not nag me.

#### Acceptance Criteria

1. WHEN the Projects page has no stored projects and the line was not dismissed THEN the app SHALL show "No projects yet. The ghost is judging your empty room." and a "Dismiss" button.
2. WHEN "Dismiss" is pressed THEN the app SHALL save `{ "emptyDismissed": true }` under the browser key `dfy.ghost.v1` and show only "No projects yet."
3. WHEN the page is reloaded after a dismiss THEN the line SHALL stay dismissed.
4. WHEN "Reset demo data" runs THEN the key SHALL be removed and the memory cleared, so the ghost line shows again.
5. IF browser storage is not available THEN the dismiss SHALL be kept in memory for this visit.

### Requirement 6: Amber ring on the Villa

**User Story:** As a visitor in the Villa (dark luxury), I want the selected item to have a warm amber ring, so that the selection fits the look.

#### Acceptance Criteria

1. WHEN an item is selected on a Villa board THEN its outline SHALL use the colour token `--ghost-amber` with a soft drop shadow.
2. WHEN an item is selected on any other board THEN the existing focus-colour ring SHALL be used.

### Requirement 7: Remove dead UI

**User Story:** As a judge, I want every visible control to do something, so that the demo is honest.

#### Acceptance Criteria

1. The chat SHALL have no Mic button and no microphone note; Send and Clear chat stay.
2. The workspace SHALL have no "Hide ribbon" / "Show ribbon" button, and the ribbon box (placeholder tabs from `docs/config/ribbon.json`) SHALL always be hidden.
3. 2D / 3D, Walkthrough and Chat SHALL keep working.

### Requirement 8: No focus box on the page heading

**User Story:** As a visitor, I do not want a dark box around the heading when a screen loads.

#### Acceptance Criteria

1. WHEN a screen loads and focus moves to the page heading (`#screen-heading`) THEN no outline SHALL be drawn on the heading.
2. Buttons, links and inputs SHALL keep their visible focus ring.
3. The heading text, tag, id and tabindex SHALL be unchanged.
