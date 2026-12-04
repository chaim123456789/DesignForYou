// M9 chat command: "change plan to 6 x 4.5" or "change plan to 6 x 4.5 x 2.8" (metres). A small pure parser. No page, no storage, no network.
// It is checked before the local reply rules. Without a height the current height is kept (h is null here).
export const USAGE = 'To change the plan, say: change plan to 6 x 4.5 (or 6 x 4.5 x 2.8) in metres.';
export const SAMPLE_REPLY = 'Make my own copy to change the plan.';

const NUM = '(\\d+(?:\\.\\d+)?)';
const SEP = '\\s*(?:x|×|\\*)\\s*';
const FULL = new RegExp(`^\\s*change\\s+(?:the\\s+)?plan\\s+to\\s+${NUM}${SEP}${NUM}(?:${SEP}${NUM})?\\s*(?:m|metres|meters)?\\s*[.!]?\\s*$`, 'i');
const START = /^\s*change\s+(?:the\s+)?plan\b/i;

// Returns { kind: 'change', w, l, h } (h is null when not given), { kind: 'usage' } for text that starts like the command but is not complete, or null.
export function parseChangePlan(text) {
  const raw = String(text ?? '');
  const m = FULL.exec(raw);
  if (m) return { kind: 'change', w: m[1], l: m[2], h: m[3] === undefined ? null : m[3] };
  return START.test(raw) ? { kind: 'usage' } : null;
}
