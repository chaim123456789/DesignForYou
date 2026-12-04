// M4 finishes: the floor and wall finish of a room, kept in the scene as the optional field finishes: { floor: id, wall: id }.
// The materials come from docs/config/materials.json. Every function here is pure (no page, no storage, no network).
import materialsRaw from '../config/materials.json?v=C20' with { type: 'json' };
import looksRaw from '../config/looks.json?v=C20' with { type: 'json' };

export const KINDS = ['floor', 'wall'];
const HEX = /^#[0-9a-fA-F]{6}$/;

// An entry that is not complete, or repeats an id, is left out, so a typo cannot stop the page.
const seen = new Set();
export const MATERIALS = (Array.isArray(materialsRaw) ? materialsRaw : []).filter((m) => m && typeof m.id === 'string' && m.id && typeof m.label === 'string'
  && KINDS.includes(m.kind) && typeof m.colour === 'string' && HEX.test(m.colour) && !seen.has(m.id) && seen.add(m.id))
  .map((m) => ({ id: m.id, label: m.label, kind: m.kind, colour: m.colour }));
export const materialById = (id) => MATERIALS.find((m) => m.id === id) || null;
export const materialsOfKind = (kind) => MATERIALS.filter((m) => m.kind === kind);

// Checks a finishes value. Returns { ok, errors: [text] }.
export function validateFinishes(finishes) {
  const errors = [];
  if (!finishes || typeof finishes !== 'object' || Array.isArray(finishes)) return { ok: false, errors: ['finishes must be an object.'] };
  for (const key of Object.keys(finishes)) {
    if (!KINDS.includes(key)) { errors.push(`finishes.${key} is not floor or wall.`); continue; }
    const m = materialById(finishes[key]);
    if (!m) errors.push(`finishes.${key}: ${String(finishes[key])} is not a known material.`);
    else if (m.kind !== key) errors.push(`finishes.${key}: ${m.id} is a ${m.kind} material.`);
  }
  return { ok: errors.length === 0, errors };
}

const without = (scene, kind) => {
  const rest = { ...(scene.finishes || {}) };
  delete rest[kind];
  const out = { ...scene, items: scene.items.map((i) => ({ ...i })) };
  if (Object.keys(rest).length) out.finishes = rest; else delete out.finishes;
  return out;
};

// Changes for the store's updateScene. Each returns a new scene, or null when nothing changes. A material is applied by its own kind.
export function applyFinish(scene, materialId) {
  const m = materialById(materialId);
  if (!m || !scene) return null;
  if (scene.finishes && scene.finishes[m.kind] === m.id) return null;
  const next = without(scene, m.kind);
  next.finishes = { ...(next.finishes || {}), [m.kind]: m.id };
  return next;
}
export function clearFinish(scene, kind) {
  if (!scene || !KINDS.includes(kind) || !scene.finishes || !(kind in scene.finishes)) return null;
  return without(scene, kind);
}

// The colours of a scene: { floor, wall }, each a hex text or null.
export function finishColours(scene) {
  const f = scene && scene.finishes && typeof scene.finishes === 'object' ? scene.finishes : {};
  const colour = (kind) => { const m = materialById(f[kind]); return m && m.kind === kind ? m.colour : null; };
  return { floor: colour('floor'), wall: colour('wall') };
}

// M13 looks: the three looks of docs/config/looks.json, each { id, label, floor, wall, tint }. An incomplete entry is left out.
const seenLooks = new Set();
export const LOOKS = (Array.isArray(looksRaw) ? looksRaw : []).filter((l) => l && typeof l.id === 'string' && l.id && typeof l.label === 'string' && typeof l.tint === 'string' && HEX.test(l.tint)
  && materialById(l.floor) && materialById(l.floor).kind === 'floor' && materialById(l.wall) && materialById(l.wall).kind === 'wall' && !seenLooks.has(l.id) && seenLooks.add(l.id))
  .map((l) => ({ id: l.id, label: l.label, floor: l.floor, wall: l.wall, tint: l.tint, why: typeof l.why === 'string' ? l.why : '' }));

// The look tint of a scene: the hex colour of the look whose floor and wall the scene has, or null (no look, so nothing is tinted).
export function lookTint(scene) {
  const f = scene && scene.finishes && typeof scene.finishes === 'object' ? scene.finishes : {};
  const look = LOOKS.find((l) => f.floor === l.floor && f.wall === l.wall);
  return look ? look.tint : null;
}

// Colours derived from a tint, for the room drawings: readable text on it, and a darker shade for the floor.
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
export const tintInk = (hex) => { const [r, g, b] = channels(hex); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.5 ? '#1c1c1e' : '#f5f5f7'; };
export const tintShade = (hex) => `#${channels(hex).map((c) => Math.round(c * 0.45).toString(16).padStart(2, '0')).join('')}`;

// Paint for the 2D plan: the floor fill and the wall outline. Without a finish: the old look (no fill, current text colour).
export function planPaint(scene) {
  const c = finishColours(scene);
  return { floorFill: c.floor || 'none', wallStroke: c.wall || 'currentColor', wallWidth: c.wall ? 4 : 2 };
}

// Paint for the 3D view: the floor fill and the two back walls.
export function build3dPaint(scene) {
  const c = finishColours(scene);
  return { floorFill: c.floor || 'none', wallFill: c.wall || 'none', wallOpacity: c.wall ? 0.6 : 1, wallStroke: c.wall || 'currentColor' };
}
