# DesignForYou — "Picture it, we build it."

DesignForYou is a browser demo for people who are not designers. You open a sample interior, view the board (the room plan and its items), edit it in the browser, and copy it as your own project or save it as a template. Everything runs in your browser. Projects, templates and settings are kept only in this browser's storage, and nothing is sent anywhere.

**Live AI is off for judging.** No page calls an AI model. The chat replies come from built-in local rules.

## The two samples

| Sample | Living room | Items | Total (demo estimate) | Look |
| --- | --- | --- | --- | --- |
| Apartment | 5 × 4 m | 7 | £1,820 | Warm |
| Villa | 7.5 × 5.5 m | 7 | £2,070 | Dark luxury |

Each sample also has a bedroom. You can edit a sample; the changes are not saved, and it goes back to the original when you reload the page or press "Reset sample". "Make my own copy" makes a saved copy you can keep editing.

## How to use the app

1. Open the page and choose "Open sample Living project" on Home, or go to **Projects** and open Apartment or Villa.
2. Choose a room to see its board. The steps are **Plan**, **Build** and **Materials**.
3. Click or tap an item to select it, then use the arrow keys to move it. Add items from the list next to the plan.
4. Press **Undo** (or Ctrl/Cmd+Z) to take a change back, and **Redo** to put it back.
5. On **Build**, switch between **2D** and **3D**. In 3D, **Walkthrough** runs a slow camera tour.
6. Open **Chat** to ask for simple changes in words. The replies come from local rules, not live AI.
7. On Projects, press **Make my own copy** on a sample, then **Open my copy**. In a room, **Save as Template** keeps the room for new projects.
8. **Settings** → **Reset demo data** clears everything this demo saved in the browser.

## The 8 specialist roles

Coordinator, Construction, Services, Interior, Structure, Lighting, Budget and Reviewer are defined in the repo, in `.kiro/agents/`. **They are not live in the demo.** In the board, each role has a badge that shows one line worked out by local code from the room (for example the item count and total, or overlaps found).

## Built with Kiro

The Kiro project files are in `.kiro/` at the root of the repository:

- **Specs:** `.kiro/specs/demo-polish/` (`requirements.md`, `design.md`, `tasks.md`) for the ghost guide, the removed dead UI and the heading focus fix. Earlier specs are in `.kiro/specs/design-team/`, `intake/`, `look-and-feel/`, `place-items/`, `project-brain/`, `room-viewer/` and `workspace-fixes/`.
- **Steering:** `.kiro/steering/demo-honesty.md` (what the demo may show and claim), plus `product.md`, `tech.md`, `vision.md`, `rules.md`, `working-rules.md` and `designforyou-knowledge.md`.
- **Hooks:** `.kiro/hooks/demo-honesty-check.json` with `demo-honesty-check.mjs` (flags banned demo wording and likely secrets on save and before a commit), `.kiro/hooks/no-secrets-before-you-stop.json` and `.kiro/hooks/keep-engine-in-sync.json`.
- **Agents:** `.kiro/agents/coordinator.json`, `construction.json`, `services.json`, `interior.json`, `structure.json`, `lighting.json`, `budget.json` and `reviewer.json` (the 8 roles, defined in the repo, not live in the demo), plus the review helpers `lock-guard.json` and `submission-checker.json`.

## Setup

- **Install:** nothing to install. The project has no dependencies.
- **Run:** the app is the static folder `docs/`. Open it through a web server, for example GitHub Pages (below). Double-clicking `docs/app.html` on your computer does not work, because browsers block the page's scripts when it is opened from a folder.
- **Test:** you need Node 22.15.0 or newer (on the 22 line, or 23.5.0 and newer). Run `npm test`.

### Publish the page (GitHub Pages)
1. On the GitHub page for the project, click **Settings**.
2. In the left list, click **Pages**.
3. Under "Build and deployment", set **Source** to "Deploy from a branch".
4. Set **Branch** to `main` and the folder to `/docs`. Click **Save**.
5. Wait about a minute and refresh. GitHub shows the page address at the top.

The expected link is `https://chaim123456789.github.io/DesignForYou/`. The demo is at `app.html` under that address.

## License

MIT. See `LICENSE`.
