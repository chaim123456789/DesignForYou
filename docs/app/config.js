// B2 config. The ribbon tabs and the steps come from two plain JSON files (docs/config/ribbon.json and steps.json), read as JSON modules,
// not as web requests. Rename or add entries there; no name is written anywhere else (rule 7).
import ribbonRaw from '../config/ribbon.json?v=design-tokens-only' with { type: 'json' };
import stepsRaw from '../config/steps.json?v=design-tokens-only' with { type: 'json' };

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
