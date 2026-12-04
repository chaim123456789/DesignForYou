// B2 config. The ribbon tabs and the steps come from two plain JSON files (docs/config/ribbon.json and steps.json), read as JSON modules,
// not as web requests. Rename or add entries there; no name is written anywhere else (rule 7).
import ribbonRaw from '../config/ribbon.json?v=C20' with { type: 'json' };
import { cleanTilt, cleanStills, DEFAULT_DURATION_MS } from './tour.js?v=C20';
import buildViewRaw from '../config/build-view.json?v=C20' with { type: 'json' };
import inspirationRaw from '../config/inspiration.json?v=C20' with { type: 'json' };
import promptsRaw from '../config/ready-prompts.json?v=C20' with { type: 'json' };
import badgesRaw from '../config/agent-badges.json?v=C20' with { type: 'json' };
import stepsRaw from '../config/steps.json?v=C20' with { type: 'json' };

const clean = (list) => (Array.isArray(list) ? list : []).filter((e) => e && typeof e.id === 'string' && e.id && typeof e.label === 'string');

// Anything that is not a list of { id, label } is left out, so a typo in a file cannot stop the page.
export function buildConfig(rawRibbon, rawSteps) {
  const seen = new Set();
  const unique = (list) => list.filter((e) => (seen.has(e.id) ? false : seen.add(e.id)));
  const ribbon = unique(clean(rawRibbon)).map((t) => ({ id: t.id, label: t.label, items: clean(t.items).map((i) => ({ id: i.id, label: i.label })) }));
  seen.clear();
  const steps = unique(clean(rawSteps)).map((s) => ({ id: s.id, label: s.label }));
  return { ribbon, steps };
}

export const CONFIG = buildConfig(ribbonRaw, stepsRaw);

// M3 Build view: how large the 3D view is, as a percentage (docs/config/build-view.json). Anything that is not a number from 10 to 100 falls back to the first value.
const pct = (v, fallback) => (typeof v === 'number' && v >= 10 && v <= 100 ? v : fallback);
export const BUILD_VIEW = { normal: pct(buildViewRaw && buildViewRaw.normal, 40), expanded: pct(buildViewRaw && buildViewRaw.expanded, 65) };

// M16 Walkthrough: the tour length, the frame spacing, the tilt limits and the four fixed views (build-view.json "tour"). Anything unusable falls back to the defaults.
const tourRaw = buildViewRaw && typeof buildViewRaw.tour === 'object' && buildViewRaw.tour ? buildViewRaw.tour : {};
const tourTilt = cleanTilt(tourRaw.tilt);
export const TOUR = {
  durationMs: typeof tourRaw.durationMs === 'number' && tourRaw.durationMs >= 1000 && tourRaw.durationMs <= 120000 ? tourRaw.durationMs : DEFAULT_DURATION_MS,
  frameMs: typeof tourRaw.frameMs === 'number' && tourRaw.frameMs >= 0 && tourRaw.frameMs <= 200 ? tourRaw.frameMs : 33,
  tilt: tourTilt,
  stillViews: cleanStills(tourRaw.stillViews, tourTilt),
};

// M4: the style cards (docs/config/inspiration.json) and the ready prompts (docs/config/ready-prompts.json). Incomplete or repeated entries are left out.
const textList = (raw) => {
  const ids = new Set();
  return (Array.isArray(raw) ? raw : []).filter((e) => e && typeof e.id === 'string' && e.id && typeof e.label === 'string' && typeof e.text === 'string' && !ids.has(e.id) && ids.add(e.id))
    .map((e) => ({ id: e.id, label: e.label, text: e.text }));
};
export const INSPIRATION = textList(inspirationRaw);
export const READY_PROMPTS = textList(promptsRaw);
// The three choices on an inspiration card, in order.
export const RATINGS = [
  { id: 'love', label: 'Love' },
  { id: 'like', label: 'Like' },
  { id: 'not-for-me', label: 'Not for me' },
];

// M7: the agent badge slots (docs/config/agent-badges.json): id, label and state "idle". The labels are placeholders. No agent logic.
export const AGENT_BADGES = (() => {
  const ids = new Set();
  return (Array.isArray(badgesRaw) ? badgesRaw : []).filter((b) => b && typeof b.id === 'string' && b.id && typeof b.label === 'string' && b.label && !ids.has(b.id) && ids.add(b.id))
    .map((b) => ({ id: b.id, label: b.label, state: 'idle' }));
})();
