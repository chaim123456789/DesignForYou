// M8 chat command: "build wall from 2,0 to 2,3" (metres; "build a wall from ..." too). A small pure parser. No page, no storage, no network.
// It is checked before the local reply rules. It only reads the text; the page creates the wall through the same code as the Build wall button.
export const USAGE = 'To build a wall, say: build wall from 2,0 to 2,3 (metres).';
export const SAMPLE_REPLY = 'Make my own copy to build walls.';
export const BUILT_REPLY = 'Wall built.';

const NUM = '(-?\\d+(?:\\.\\d+)?)';
const POINT = `\\(?\\s*${NUM}\\s*,\\s*${NUM}\\s*\\)?`;
const FULL = new RegExp(`^\\s*build\\s+(?:a\\s+)?wall\\s+from\\s+${POINT}\\s+to\\s+${POINT}\\s*[.!]?\\s*$`, 'i');
const START = /^\s*build\s+(?:a\s+)?wall\b/i;

// Returns { kind: 'build', start: { x, y }, end: { x, y } } for a good command, { kind: 'usage' } for text that starts like one but is not complete, or null.
export function parseBuildWall(text) {
  const raw = String(text ?? '');
  const m = FULL.exec(raw);
  if (m) return { kind: 'build', start: { x: Number(m[1]), y: Number(m[2]) }, end: { x: Number(m[3]), y: Number(m[4]) } };
  return START.test(raw) ? { kind: 'usage' } : null;
}
