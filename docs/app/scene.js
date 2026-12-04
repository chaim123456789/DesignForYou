// M3 (C5) scene model. One scene per room, kept at project.scenes[room]:
//   { version: 1, room: 'living', items: [ { id, type, x, y, rotation, w, d, h } ], finishes?: { floor: id, wall: id }, walls?: [ { id, x1, y1, x2, y2 } ] }
// M4: finishes is optional (see finishes.js). M8: walls is optional (see walls.js). The scene version stays 1.
// Units are metres. x and y are the item centre, measured from the room's top-left corner. rotation is 0, 90, 180 or 270.
// The room size is NOT in the scene: it stays in roomSizes. Every function here is pure (no page, no storage, no network).
import { validateFinishes } from './finishes.js?v=C18';
import { validateWalls } from './walls.js?v=C18';
import stickersRaw from '../config/stickers.json?v=C18' with { type: 'json' };

export const VERSION = 1;
export const SCENE_ROOMS = ['living', 'bedroom'];
export const ROTATIONS = [0, 90, 180, 270];
export const GRID = 0.1;
const EPS = 1e-6;

const num = (v) => typeof v === 'number' && Number.isFinite(v);
const pos = (v) => num(v) && v > 0;
export const snap = (v) => Math.round(v * 10) / 10;
const r2 = (v) => Math.round(v * 100) / 100;

// The sticker catalogue (docs/config/stickers.json). An entry that is not complete is left out, so a typo cannot stop the page.
export const STICKERS = (Array.isArray(stickersRaw) ? stickersRaw : []).filter((s) => s && typeof s.id === 'string' && s.id && typeof s.label === 'string'
  && Array.isArray(s.rooms) && s.rooms.length > 0 && s.rooms.every((r) => SCENE_ROOMS.includes(r)) && pos(s.w) && pos(s.d) && pos(s.h) && typeof s.shape === 'string' && s.shape !== '')
  .map((s) => ({ id: s.id, label: s.label, rooms: [...s.rooms], w: s.w, d: s.d, h: s.h, shape: s.shape, price: Number.isInteger(s.price) && s.price >= 0 ? s.price : 0 }));
export const stickerById = (id) => STICKERS.find((s) => s.id === id) || null;
export const stickersFor = (room) => STICKERS.filter((s) => s.rooms.includes(room));

export const emptyScene = (room) => ({ version: VERSION, room, items: [] });
export const copyScene = (scene) => ({ ...scene, items: scene.items.map((i) => ({ ...i })) });

// The floor space an item covers once rotated: 90 and 270 swap width and depth.
export function footprint(item) {
  const turned = item.rotation === 90 || item.rotation === 270;
  return { fw: turned ? item.d : item.w, fd: turned ? item.w : item.d };
}

export const fitsIn = (item, size) => {
  const { fw, fd } = footprint(item);
  return item.x - fw / 2 >= -EPS && item.x + fw / 2 <= size.w + EPS && item.y - fd / 2 >= -EPS && item.y + fd / 2 <= size.l + EPS;
};

// Checks a scene against the room size { w, l, h }. Returns { ok, errors: [text] }. An empty scene is fine without a size; items need one.
export function validateScene(scene, roomSize) {
  const errors = [];
  if (!scene || typeof scene !== 'object' || Array.isArray(scene)) return { ok: false, errors: ['The scene is not an object.'] };
  if (scene.version !== VERSION) errors.push(`version must be ${VERSION}.`);
  if (!SCENE_ROOMS.includes(scene.room)) errors.push('room must be living or bedroom.');
  for (const key of ['size', 'roomSize', 'width', 'length']) if (key in scene) errors.push(`${key} does not belong in a scene: the room size stays in roomSizes.`);
  if ('finishes' in scene) for (const e of validateFinishes(scene.finishes).errors) errors.push(e);
  if ('walls' in scene) {
    const size = roomSize && pos(roomSize.w) && pos(roomSize.l) ? roomSize : null;
    if (Array.isArray(scene.walls) && scene.walls.length && !size) errors.push('The room has no size yet, so it cannot hold walls.');
    else for (const e of validateWalls(scene.walls, size)) errors.push(e);
  }
  if (!Array.isArray(scene.items)) { errors.push('items must be a list.'); return { ok: false, errors }; }
  const sizeOk = roomSize && pos(roomSize.w) && pos(roomSize.l);
  if (scene.items.length && !sizeOk) errors.push('The room has no size yet, so it cannot hold items.');
  const seen = new Set();
  scene.items.forEach((item, n) => {
    const at = `items[${n}]`;
    if (!item || typeof item !== 'object' || Array.isArray(item)) { errors.push(`${at} is not an object.`); return; }
    if (typeof item.id !== 'string' || !item.id) errors.push(`${at}: id must be text.`);
    else if (seen.has(item.id)) errors.push(`${at}: id ${item.id} is used twice.`);
    else seen.add(item.id);
    const sticker = stickerById(item.type);
    if (!sticker) errors.push(`${at}: type ${String(item.type)} is not a known sticker.`);
    else if (SCENE_ROOMS.includes(scene.room) && !sticker.rooms.includes(scene.room)) errors.push(`${at}: ${item.type} does not belong in the ${scene.room}.`);
    for (const key of ['x', 'y']) if (!num(item[key])) errors.push(`${at}: ${key} must be a number.`);
    for (const key of ['w', 'd', 'h']) if (!pos(item[key])) errors.push(`${at}: ${key} must be a number above 0.`);
    if (!ROTATIONS.includes(item.rotation)) errors.push(`${at}: rotation must be 0, 90, 180 or 270.`);
    const numeric = num(item.x) && num(item.y) && pos(item.w) && pos(item.d) && ROTATIONS.includes(item.rotation);
    if (numeric && sizeOk && !fitsIn(item, roomSize)) errors.push(`${at}: ${item.id} does not fit inside the room.`);
  });
  return { ok: errors.length === 0, errors };
}

// The nearest centre on the 0.1 m grid that keeps the whole item inside the room. Returns { x, y, fits }; fits is false when the item is bigger than the room.
export function clampCentre(item, size, x = item.x, y = item.y) {
  const { fw, fd } = footprint(item);
  const axis = (v, extent, room) => {
    const lo = Math.ceil((extent / 2) * 10 - 1e-9) / 10;
    const hi = Math.floor((room - extent / 2) * 10 + 1e-9) / 10;
    if (extent > room + EPS) return { v: r2(room / 2), fits: false };
    if (lo > hi) return { v: r2(room / 2), fits: true };
    return { v: Math.min(hi, Math.max(lo, snap(v))), fits: true };
  };
  const a = axis(x, fw, size.w);
  const b = axis(y, fd, size.l);
  return { x: a.v, y: b.v, fits: a.fits && b.fits };
}

const freshId = (scene, type) => {
  let n = scene.items.filter((i) => i.type === type).length + 1;
  while (scene.items.some((i) => i.id === `${type}-${n}`)) n += 1;
  return `${type}-${n}`;
};

// ---- Changes. Each takes a scene and returns a new scene, or null when nothing can change. They are passed to the store's updateScene. ----
export function addItem(scene, stickerId, x, y, size) {
  const sticker = stickerById(stickerId);
  if (!sticker || !size || !sticker.rooms.includes(scene.room)) return null;
  const item = { id: freshId(scene, sticker.id), type: sticker.id, x, y, rotation: 0, w: sticker.w, d: sticker.d, h: sticker.h };
  const at = clampCentre(item, size, x, y);
  if (!at.fits) return null;
  return { ...copyScene(scene), items: [...scene.items.map((i) => ({ ...i })), { ...item, x: at.x, y: at.y }] };
}
// The centre of the room, on the grid. Used by "click a sticker".
export const roomCentre = (size) => ({ x: snap(size.w / 2), y: snap(size.l / 2) });

const change = (scene, id, fn) => {
  if (!scene.items.some((i) => i.id === id)) return null;
  return { ...copyScene(scene), items: scene.items.map((i) => (i.id === id ? fn({ ...i }) : { ...i })) };
};
export const moveItem = (scene, id, x, y, size) => change(scene, id, (i) => { const at = clampCentre(i, size, x, y); return { ...i, x: at.x, y: at.y }; });
export const nudgeItem = (scene, id, dx, dy, size) => change(scene, id, (i) => { const at = clampCentre(i, size, i.x + dx, i.y + dy); return { ...i, x: at.x, y: at.y }; });
export const rotateItem = (scene, id, size) => change(scene, id, (i) => { const turned = { ...i, rotation: (i.rotation + 90) % 360 }; const at = clampCentre(turned, size); return { ...turned, x: at.x, y: at.y }; });
export const deleteItem = (scene, id) => (scene.items.some((i) => i.id === id) ? { ...copyScene(scene), items: scene.items.filter((i) => i.id !== id).map((i) => ({ ...i })) } : null);

// After the room size changes: every item that falls outside is moved inside. ok is false when an item is bigger than the new room.
export function clampScene(scene, size) {
  let ok = true;
  const items = scene.items.map((i) => {
    if (fitsIn(i, size)) return { ...i };
    const at = clampCentre(i, size);
    if (!at.fits) ok = false;
    return { ...i, x: at.x, y: at.y };
  });
  return { ok, scene: { ...scene, items } };
}

// Turns a pointer position (client pixels) into metres inside the room. rect is the svg's on-screen box; viewBox is "0 0 w h" in drawing units
// (the svg keeps its proportions and sits in the middle of its box); k is drawing units per metre; margin is the drawing space left of and above the room.
export function clientToMetres(point, rect, viewBox, k, margin) {
  const [, , vw, vh] = viewBox.split(' ').map(Number);
  const scale = Math.min(rect.width / vw, rect.height / vh);
  const ox = (rect.width - vw * scale) / 2;
  const oy = (rect.height - vh * scale) / 2;
  const ux = (point.x - rect.left - ox) / scale;
  const uy = (point.y - rect.top - oy) / scale;
  return { x: (ux - margin) / k, y: (uy - margin) / k };
}
