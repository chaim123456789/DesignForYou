# Tasks: Workspace fixes

Built straight away, one task at a time, with no stop unless a task fails twice. After every task `npm test` runs and every earlier test keeps passing. A test that only asserted an old look detail may change; each change is listed in `KIRO_LOG.md` with its reason. `npm run export-engine` is run after any change under `src/` (none is planned).

- **Step 0.** `vision.md` gets the positioning sentence and the honesty rules. Cache tag `fix-look-2` on all page files.
- **Task 1. Expand** (R1)
- **Task 2. Ribbon** (R2)
- **Task 3. Size** (R3)
- **Task 4. Legible 3D** (R4)
- **Task 5. Settings page** (R5)
- **Task 6. Project page** (R6)
- **Task 7. Dark theme** (R7)

Tests live in `test/fix-look-*.test.js`; their names start with `F1:` to `F7:` and `F0:`.

Status: all seven tasks built on 2026-12-01 with no stop (none failed). Proof is in `acceptance-checklist.md`.
