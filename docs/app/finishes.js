// M4 finishes: the floor and wall finish of a room, kept in the scene as the optional field finishes: { floor: id, wall: id }.
// The materials come from docs/config/materials.json. Every function here is pure (no page, no storage, no network).
import materialsRaw from '../config/materials.json?v=C14' with { type: 'json' };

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
