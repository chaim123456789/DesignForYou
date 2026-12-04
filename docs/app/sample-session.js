// M15 sample session. A sample (Apartment, Villa, the Home sample) can be edited in memory. The first edit of a room makes a working copy of its scene and size.
// The copy is never written to storage, never counted and never listed in Your projects. A reload (or "Reset sample") brings the original back.
// Undo and Redo work on the copy through the same kind of history as a stored project. Pure state in one Map: no page, no storage, no network.
import { isSampleId, sampleScene, sampleSize } from './data.js?v=C19';
import { validateScene, clampScene, SCENE_ROOMS } from './scene.js?v=C19';
import { validateSize } from './room-size.js?v=C19';
import { firstWallOutside, wallLabel } from './walls.js?v=C19';
import { scalePlan } from './plan-scale.js?v=C19';

export const SAMPLE_HISTORY_LIMIT = 30;
export const SAMPLE_LABEL = 'Sample: edits are not saved.';

const clone = (v) => JSON.parse(JSON.stringify(v));
const sessions = new Map(); // `${id}/${room}` -> { scene, size, undo: [{ scene, size? }], redo: [...] }
const keyOf = (id, room) => `${id}/${room}`;
const valid = (id, room) => typeof id === 'string' && isSampleId(id) && SCENE_ROOMS.includes(room) && sampleSize(id, room) !== null && sampleScene(id, room) !== null;
const keep = (list) => { while (list.length > SAMPLE_HISTORY_LIMIT) list.shift(); };

// Makes the working copy on the first edit. Returns the entry, or null for an id or room that is not a sample room.
function entryFor(id, room, create) {
  if (!valid(id, room)) return null;
  const k = keyOf(id, room);
  if (!sessions.has(k) && create) sessions.set(k, { scene: sampleScene(id, room), size: sampleSize(id, room), undo: [], redo: [] });
  return sessions.get(k) || null;
}

// The scene of a sample room: the working copy when there is one, else the original. Always a copy. Null when it is not a sample room.
export function getSceneOf(id, room) {
  const e = entryFor(id, room, false);
  return e ? clone(e.scene) : (valid(id, room) ? sampleScene(id, room) : null);
}
export function getSizeOf(id, room) {
  const e = entryFor(id, room, false);
  return e ? { ...e.size } : (valid(id, room) ? sampleSize(id, room) : null);
}
export const isEdited = (id, room) => sessions.has(keyOf(id, room));

// The one way to change a sample scene. Same contract as the store's updateScene: fn gets a copy and returns the new scene, or null for "no change".
export function updateScene(id, room, fn) {
  if (!valid(id, room)) return { ok: false, errors: { project: 'Sample not found.' } };
  const before = getSceneOf(id, room);
  const size = getSizeOf(id, room);
  const after = typeof fn === 'function' ? fn(clone(before)) : null;
  if (!after) return { ok: true, scene: before, changed: false };
  const next = clone(after);
  const check = validateScene(next, size);
  if (!check.ok || next.room !== room) return { ok: false, errors: { project: `The change was not saved: ${check.errors[0] || 'wrong room'}` } };
  const e = entryFor(id, room, true);
  e.undo.push({ scene: before }); keep(e.undo); e.redo = [];
  e.scene = next;
  return { ok: true, scene: clone(next), changed: true };
}

// Save size on a sample. Same checks as the store: a wall or an item that cannot fit stops it; other items are moved inside.
export function setRoomSize(id, room, input) {
  if (!valid(id, room)) return { ok: false, errors: { project: 'Sample not found.' } };
  const check = validateSize(input);
  if (!check.ok) return { ok: false, errors: check.errors };
  const scene = getSceneOf(id, room);
  const badWall = firstWallOutside(scene.walls, check.value);
  if (badWall) return { ok: false, errors: { project: `${wallLabel(badWall.wall, badWall.n)} would be outside this room size. Delete it or choose a bigger size.` } };
  const moved = clampScene(scene, check.value);
  if (!moved.ok) return { ok: false, errors: { project: 'An item is bigger than this room size. Delete it or choose a bigger size.' } };
  const e = entryFor(id, room, true);
  e.size = { ...check.value }; e.scene = moved.scene;
  e.undo = []; e.redo = []; // a size change is not part of the history
  return { ok: true, size: { ...check.value } };
}

// Change plan on a sample: the new size and the scaled scene together, as one history entry that also carries the old size.
export function changePlan(id, room, input) {
  if (!valid(id, room)) return { ok: false, errors: { project: 'Sample not found.' } };
  const oldSize = getSizeOf(id, room);
  const check = validateSize(input);
  if (!check.ok) return { ok: false, errors: check.errors };
  const before = getSceneOf(id, room);
  const scaled = scalePlan(oldSize, check.value, before);
  if (!scaled.ok) return { ok: false, errors: { project: scaled.text } };
  const e = entryFor(id, room, true);
  e.undo.push({ scene: before, size: { ...oldSize } }); keep(e.undo); e.redo = [];
  e.size = { ...check.value }; e.scene = clone(scaled.scene);
  return { ok: true, size: { ...check.value }, scene: clone(scaled.scene), text: scaled.text };
}

export const canUndo = (id, room) => { const e = sessions.get(keyOf(id, room)); return Boolean(e && e.undo.length); };
export const canRedo = (id, room) => { const e = sessions.get(keyOf(id, room)); return Boolean(e && e.redo.length); };

function step(id, room, dir) {
  const none = { ok: false, errors: { project: dir === 'undo' ? 'Nothing to undo.' : 'Nothing to redo.' } };
  const e = sessions.get(keyOf(id, room));
  const from = e ? (dir === 'undo' ? e.undo : e.redo) : [];
  if (!e || !from.length) return none;
  const entry = from.pop();
  const targetSize = entry.size || e.size;
  if (!validateScene(entry.scene, targetSize).ok || entry.scene.room !== room) return { ok: false, errors: { project: 'That step no longer fits the room.' } };
  const other = dir === 'undo' ? e.redo : e.undo;
  other.push(entry.size ? { scene: clone(e.scene), size: { ...e.size } } : { scene: clone(e.scene) }); keep(other);
  e.scene = clone(entry.scene);
  if (entry.size) e.size = { ...entry.size };
  return { ok: true, scene: clone(e.scene), size: { ...e.size } };
}
export const undo = (id, room) => step(id, room, 'undo');
export const redo = (id, room) => step(id, room, 'redo');

// Throws the working copy away: the original scene and size come back, and the history goes.
export function reset(id, room) {
  if (!valid(id, room)) return false;
  return sessions.delete(keyOf(id, room));
}
export function resetAllSamples() { sessions.clear(); }
