// M15 chat edits. Plain typed requests that change the room: "make it cosier", "make it brighter", "make it more luxurious", "add a <item>", "remove the <item>", "undo that".
// These are local rules, NOT live AI. Pure: no page, no storage, no network.
//   parseEdit(text)                 -> an edit { kind: 'look' | 'cosy' | 'add' | 'remove' | 'undo', ... } or null
//   applyEdit(scene, edit, size)    -> { scene, changes: [text], changed, text }   (the scene given in is never changed)
//   findFreeSpot(scene, size, item) -> { x, y } on the 0.1 m grid, or null when there is no free spot inside the room
import { STICKERS, stickerById, addItem, footprint } from './scene.js?v=C19';
import { applyLook, lookOf, lookById } from './looks.js?v=C19';

const EPS = 1e-6;
const LEAD = '(?:please )?(?:(?:can|could|would) you )?';
const MAKE = '(?:make (?:it|this|the room|this room|my room|the living room|this living room|the bedroom|this bedroom) )?(?:feel |look )?(?:a bit |a little |much |more )?';
const WORDS = {
  cosy: 'cosier|cozier|cosy|cozy',
  bright: 'brighter|lighter|bright|light',
  luxury: 'luxurious|luxury|darker|dark',
};
const LOOK_FOR = { cosy: 'warm', bright: 'bright', luxury: 'dark' };
const LOOK_RE = Object.fromEntries(Object.entries(WORDS).map(([k, w]) => [k, new RegExp(`^${LEAD}${MAKE}(?:${w})(?: please)?$`)]));
const UNDO_RE = new RegExp(`^${LEAD}undo (?:that|it|the last change|my last change|the last edit)(?: please)?$`);
const ITEM_RE = new RegExp(`^${LEAD}(add|put in|remove|delete|take out|take away|get rid of)(?: (?:a|an|the|one|another|some|my))? ([a-z ]+?)(?: please)?$`);

// Other plain words for the 13 stickers.
const ALIASES = { lamp: 'floor-lamp', 'standing lamp': 'floor-lamp', tv: 'tv-unit', 'tv stand': 'tv-unit', couch: 'sofa', bookcase: 'bookshelf', bed: 'double-bed', nightstand: 'bedside-table', bedside: 'bedside-table', 'night table': 'bedside-table', 'coffee tables': 'coffee-table' };

const normalise = (text) => String(text ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const singular = (w) => (w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);

// The sticker named by some words, or null. Matches the label or the id ("floor lamp", "tv unit"), a plural, or an alias.
export function stickerFromWords(words) {
  const w = normalise(words);
  if (!w) return null;
  for (const s of STICKERS) {
    const names = [normalise(s.label), normalise(s.id)];
    if (names.includes(w) || names.includes(singular(w))) return s;
  }
  const alias = ALIASES[w] || ALIASES[singular(w)];
  return alias ? stickerById(alias) : null;
}

// Returns an edit for a request we know, or null. Case does not matter. Unknown text and unknown items give null.
export function parseEdit(text) {
  const t = normalise(text);
  if (!t) return null;
  if (UNDO_RE.test(t)) return { kind: 'undo' };
  for (const [kind, re] of Object.entries(LOOK_RE)) if (re.test(t)) return kind === 'cosy' ? { kind: 'cosy' } : { kind: 'look', look: LOOK_FOR[kind] };
  const m = ITEM_RE.exec(t);
  if (m) {
    const sticker = stickerFromWords(m[2]);
    if (sticker) return { kind: /^(add|put in)$/.test(m[1]) ? 'add' : 'remove', item: sticker.id };
  }
  return null;
}

// ---- Free spot ----
const lowerLabel = (label) => label.replace(/^([A-Z])(?![A-Z])/, (c) => c.toLowerCase());
const article = (label) => (/^[aeiou]/i.test(label) ? 'an' : 'a');
const aOrAn = (s) => `${article(s.label)} ${lowerLabel(s.label)}`;

const rectOf = (item) => { const { fw, fd } = footprint(item); return { x1: item.x - fw / 2, x2: item.x + fw / 2, y1: item.y - fd / 2, y2: item.y + fd / 2 }; };
const wallRect = (w) => ({ x1: Math.min(w.x1, w.x2) - 0.05, x2: Math.max(w.x1, w.x2) + 0.05, y1: Math.min(w.y1, w.y2) - 0.05, y2: Math.max(w.y1, w.y2) + 0.05 });
const overlaps = (a, b) => a.x1 < b.x2 - EPS && a.x2 > b.x1 + EPS && a.y1 < b.y2 - EPS && a.y2 > b.y1 + EPS;

// A free spot for an item of { w, d, h } (not turned) inside the room { w, l }: centre on the 0.1 m grid, whole footprint inside, no overlap with an item or a wall.
// Low things (a rug) go nearest the middle of the room; everything else goes nearest a room wall. Same scene, same answer. Returns { x, y } or null.
export function findFreeSpot(scene, size, item) {
  if (!scene || !Array.isArray(scene.items) || !size || !(size.w > 0) || !(size.l > 0) || !item) return null;
  const probe = { x: 0, y: 0, rotation: 0, w: item.w, d: item.d };
  const { fw, fd } = footprint(probe);
  const loX = Math.ceil((fw / 2) * 10 - 1e-9); const hiX = Math.floor((size.w - fw / 2) * 10 + 1e-9);
  const loY = Math.ceil((fd / 2) * 10 - 1e-9); const hiY = Math.floor((size.l - fd / 2) * 10 + 1e-9);
  if (loX > hiX || loY > hiY) return null;
  const blockers = [...scene.items.map(rectOf), ...(Array.isArray(scene.walls) ? scene.walls.map(wallRect) : [])];
  const low = item.h <= 0.1;
  let best = null;
  for (let iy = loY; iy <= hiY; iy += 1) {
    for (let ix = loX; ix <= hiX; ix += 1) {
      const x = ix / 10; const y = iy / 10;
      const r = { x1: x - fw / 2, x2: x + fw / 2, y1: y - fd / 2, y2: y + fd / 2 };
      if (blockers.some((b) => overlaps(r, b))) continue;
      const score = low ? Math.hypot(x - size.w / 2, y - size.l / 2) : Math.min(x - fw / 2, size.w - x - fw / 2, y - fd / 2, size.l - y - fd / 2);
      if (!best || score < best.score - EPS) best = { x, y, score };
    }
  }
  return best ? { x: best.x, y: best.y } : null;
}

const list = (parts) => (parts.length > 2 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts.join(' and '));
const sentence = (s) => `${s.charAt(0).toUpperCase()}${s.slice(1)}.`;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// Puts one item of a type in a free spot. Returns { scene } or { reason } (the reason is a short plain phrase).
function place(scene, size, stickerId) {
  const sticker = stickerById(stickerId);
  if (!sticker) return { reason: 'that is not something I can add' };
  if (!sticker.rooms.includes(scene.room)) return { reason: `${aOrAn(sticker)} does not go in the ${scene.room === 'living' ? 'living room' : 'bedroom'}`, skip: true };
  const spot = findFreeSpot(scene, size, sticker);
  const next = spot ? addItem(scene, stickerId, spot.x, spot.y, size) : null;
  return next ? { scene: next } : { reason: `there is no free space for ${aOrAn(sticker)}` };
}

// Applies one edit to a scene. size is the room size { w, l, h }. Returns { scene, changes, changed, text }:
// scene is a new scene (the same one when nothing changed), changes is the list of what changed, text is the one-line reply.
export function applyEdit(scene, edit, size) {
  const unchanged = (text) => ({ scene, changes: [], changed: false, text });
  if (!scene || !Array.isArray(scene.items) || !edit || typeof edit !== 'object') return unchanged('Nothing changed.');
  if (edit.kind === 'undo') return { ...unchanged('Undid the last change.'), undo: true };

  if (edit.kind === 'look') {
    const look = lookById(edit.look);
    if (!look) return unchanged('Nothing changed.');
    if (lookOf(scene) === look.id) return unchanged(`It is already ${look.label}. Nothing changed.`);
    const next = applyLook(scene, look.id);
    return { scene: next, changes: [`Switched to ${look.label}`], changed: true, text: sentence(`switched to ${look.label}`) };
  }

  if (edit.kind === 'cosy') {
    const warm = lookById('warm');
    let current = scene;
    const changes = [];
    const added = [];
    const missed = [];
    if (lookOf(current) !== 'warm') { current = applyLook(current, 'warm'); changes.push(`Switched to ${warm.label}`); }
    for (const id of ['rug', 'floor-lamp']) {
      const s = stickerById(id);
      if (!s || !s.rooms.includes(scene.room) || current.items.some((i) => i.type === id)) continue;
      const done = place(current, size, id);
      if (done.scene) { current = done.scene; added.push(aOrAn(s)); changes.push(`Added ${aOrAn(s)}`); } else missed.push(aOrAn(s));
    }
    if (!changes.length) return unchanged(missed.length ? `It is already Warm, and there is no free space for ${list(missed)}. Nothing changed.` : 'It is already cosy: Warm look, with a rug and a floor lamp. Nothing changed.');
    const parts = [];
    if (changes.some((c) => c.startsWith('Switched'))) parts.push(`switched to ${warm.label}`);
    if (added.length) parts.push(`added ${list(added)}`);
    if (missed.length) parts.push(`no free space for ${list(missed)}`);
    return { scene: current, changes, changed: true, text: sentence(parts.join(', ')) };
  }

  if (edit.kind === 'add') {
    const s = stickerById(edit.item);
    if (!s) return unchanged('Nothing changed.');
    const done = place(scene, size, s.id);
    if (!done.scene) return unchanged(`Nothing changed: ${done.reason}.`);
    return { scene: done.scene, changes: [`Added ${aOrAn(s)}`], changed: true, text: sentence(`added ${aOrAn(s)}`) };
  }

  if (edit.kind === 'remove') {
    const s = stickerById(edit.item);
    if (!s) return unchanged('Nothing changed.');
    const last = [...scene.items].reverse().find((i) => i.type === s.id);
    if (!last) return unchanged(`There is no ${lowerLabel(s.label)} in this room. Nothing changed.`);
    const next = { ...scene, items: scene.items.filter((i) => i.id !== last.id).map((i) => ({ ...i })) };
    if (Array.isArray(scene.walls)) next.walls = scene.walls.map((w) => ({ ...w }));
    if (scene.finishes) next.finishes = { ...scene.finishes };
    return { scene: next, changes: [`Removed the ${lowerLabel(s.label)}`], changed: !same(scene, next), text: sentence(`removed the ${lowerLabel(s.label)}`) };
  }

  return unchanged('Nothing changed.');
}
