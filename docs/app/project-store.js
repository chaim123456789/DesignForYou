// C2 project store: create, list, get, remove. Projects live in this browser only (localStorage, key dfy.projects.v1).
// Every storage access is wrapped in try/catch. When storage is missing or refuses, the store keeps the list in memory and nothing crashes.
// A project is { id, name, rooms, createdAt, scenes, roomSizes }. scenes is { living: scene, bedroom: scene } (see scene.js); a room with no scene yet has none.
// M4: inspiration is { <card id>: 'love' | 'like' | 'not-for-me' }, one choice per card, per project.
// roomSizes is { living: { w, l, h }, bedroom: { ... } } in metres, one entry per room once a size is saved. No outside connections.
export const STORAGE_KEY = 'dfy.projects.v1';
import { PROJECTS, isSampleId, sampleSize, sampleScene } from './data.js?v=C20';
import { validateSize, cleanSize } from './room-size.js?v=C20';
import { clearProfileMemory } from './profile-store.js?v=C20';
import { clearChatFor, clearChatMemory } from './chat-store.js?v=C20';
import { getTemplate, clearTemplateMemory } from './template-store.js?v=C20';
import { clearGhostMemory } from './ghost-store.js?v=C20';
import { INSPIRATION, RATINGS } from './config.js?v=C20';
import { validateScene, emptyScene, clampScene, SCENE_ROOMS } from './scene.js?v=C20';
import { firstWallOutside, wallLabel } from './walls.js?v=C20';
import { scalePlan } from './plan-scale.js?v=C20';
import { THEMES, sampleTheme } from './theme.js?v=C20';
import { resetAllSamples } from './sample-session.js?v=C20';

export const ROOM_IDS = ['living', 'bedroom'];
export const NAME_MAX = 60;
// M6: how many earlier scenes Undo can go back through, per project and room (kept in memory for the session only).
export const HISTORY_LIMIT = 30;
// Ids that belong to the static entries in data.js. A stored project can never use them.
export const RESERVED_IDS = ['sample-living', 'apartment', 'villa'];

export const ERRORS = {
  nameRequired: 'Enter a project name.',
  nameTooLong: `Use ${NAME_MAX} characters or fewer.`,
  roomsRequired: 'Choose at least one room.',
};

// Checks the form values. Returns { ok, errors: { name?, rooms? }, value: { name, rooms } } with the name trimmed and the rooms in a fixed order.
export function validate(input) {
  const raw = input && typeof input === 'object' ? input : {};
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const picked = Array.isArray(raw.rooms) ? raw.rooms : [];
  const rooms = ROOM_IDS.filter((r) => picked.includes(r));
  const errors = {};
  if (!name) errors.name = ERRORS.nameRequired;
  else if (name.length > NAME_MAX) errors.name = ERRORS.nameTooLong;
  if (!rooms.length) errors.rooms = ERRORS.roomsRequired;
  return { ok: Object.keys(errors).length === 0, errors, value: { name, rooms } };
}

const wellFormed = (p) => p && typeof p === 'object' && typeof p.id === 'string' && /^[a-z0-9-]{1,40}$/.test(p.id) && !RESERVED_IDS.includes(p.id)
  && typeof p.name === 'string' && p.name.trim() !== '' && Array.isArray(p.rooms) && p.rooms.length > 0 && p.rooms.every((r) => ROOM_IDS.includes(r));

function clean(p) {
  const rooms = ROOM_IDS.filter((r) => p.rooms.includes(r));
  const roomSizes = cleanSizes(p.roomSizes, p.rooms);
  const out = { id: p.id, name: p.name, rooms, createdAt: typeof p.createdAt === 'string' ? p.createdAt : '', scenes: cleanScenes(p.scenes, rooms, roomSizes), roomSizes, inspiration: cleanInspiration(p.inspiration) };
  if (THEMES.includes(p.theme)) out.theme = p.theme; // M11: a copy of a sample keeps the sample's theme
  return out;
}

// M4: keeps only known cards with a known choice.
function cleanInspiration(raw) {
  const out = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const card of INSPIRATION) if (RATINGS.some((r) => r.id === raw[card.id])) out[card.id] = raw[card.id];
  return out;
}

// M3: keeps only the scenes that pass validateScene against the room's saved size, for rooms the project has.
function cleanScenes(scenes, rooms, roomSizes) {
  const out = {};
  if (!scenes || typeof scenes !== 'object' || Array.isArray(scenes)) return out;
  for (const r of SCENE_ROOMS) {
    const scene = scenes[r];
    if (rooms.includes(r) && scene && scene.room === r && validateScene(scene, roomSizes[r] || null).ok) out[r] = JSON.parse(JSON.stringify(scene));
  }
  return out;
}

// Keeps only the sizes that pass the room limits and belong to a room the project has.
function cleanSizes(sizes, rooms) {
  const out = {};
  if (!sizes || typeof sizes !== 'object' || Array.isArray(sizes)) return out;
  for (const r of ROOM_IDS) {
    const size = rooms.includes(r) ? cleanSize(sizes[r]) : null;
    if (size) out[r] = size;
  }
  return out;
}

const copy = (p) => ({ ...p, inspiration: { ...(p.inspiration || {}) }, rooms: [...p.rooms], scenes: JSON.parse(JSON.stringify(p.scenes || {})), roomSizes: Object.fromEntries(Object.entries(p.roomSizes || {}).map(([k, v]) => [k, { ...v }])) });

function browserStorage() {
  try { return globalThis.localStorage || null; } catch { return null; }
}

// storage: an object with getItem and setItem (default: the browser's localStorage). Options let tests fix the clock and the ids.
export function createStore(storage = browserStorage(), options = {}) {
  const now = options.now || (() => new Date().toISOString());
  let counter = 0;
  const newId = options.newId || (() => { counter += 1; return `p${Date.now().toString(36)}${counter.toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`; });
  let memory = [];
  let usingMemory = !storage;
  let writeFailed = false; // the last write was refused: what is in memory is newer than what storage holds
  const history = new Map(); // M6: `${id}/${room}` -> { undo: [scene], redo: [scene] }
  const hist = (id, room) => { const k = `${id}/${room}`; if (!history.has(k)) history.set(k, { undo: [], redo: [] }); return history.get(k); };
  const dropHistory = (id, room) => { for (const k of [...history.keys()]) if (k.startsWith(`${id}/`) && (!room || k === `${id}/${room}`)) history.delete(k); };
  const keep = (list) => { while (list.length > HISTORY_LIMIT) list.shift(); };

  function read() {
    if (storage && !writeFailed) {
      try {
        const text = storage.getItem(STORAGE_KEY);
        let list = [];
        if (text) {
          try { const data = JSON.parse(text); list = Array.isArray(data) ? data.filter(wellFormed).map(clean) : []; } catch { list = []; }
        }
        memory = list;
        usingMemory = false;
        return list;
      } catch { usingMemory = true; }
    }
    return memory;
  }

  function write(list) {
    memory = list;
    if (!storage) return;
    try { storage.setItem(STORAGE_KEY, JSON.stringify(list)); usingMemory = false; writeFailed = false; } catch { usingMemory = true; writeFailed = true; }
  }

  // M6: moves one step back or forward. The scene it restores is checked against the saved room size; nothing is added to the history by the step itself.
  function stepHistory(id, room, dir) {
    const none = { ok: false, errors: { project: dir === 'undo' ? 'Nothing to undo.' : 'Nothing to redo.' } };
    if (typeof id !== 'string' || isSampleId(id) || !SCENE_ROOMS.includes(room)) return none;
    const list = read();
    const found = list.find((p) => p.id === id);
    const size = found && found.roomSizes ? found.roomSizes[room] : null;
    const h = history.get(`${id}/${room}`);
    const from = h ? (dir === 'undo' ? h.undo : h.redo) : [];
    if (!found || !size || !found.rooms.includes(room) || !from.length) return none;
    // M9: an entry is { scene } or, for a Change plan step, { scene, size }. A step with a size restores the size and the scene together.
    const entry = from.pop();
    const target = entry.scene;
    const targetSize = entry.size || size;
    if (!validateScene(target, targetSize).ok || target.room !== room) return { ok: false, errors: { project: 'That step no longer fits the room.' } };
    const current = found.scenes && found.scenes[room] ? JSON.parse(JSON.stringify(found.scenes[room])) : emptyScene(room);
    const other = dir === 'undo' ? h.redo : h.undo;
    other.push(entry.size ? { scene: current, size: { ...size } } : { scene: current }); keep(other);
    write(list.map((p) => (p.id === id ? { ...p, scenes: { ...p.scenes, [room]: JSON.parse(JSON.stringify(target)) }, roomSizes: entry.size ? { ...p.roomSizes, [room]: { ...entry.size } } : p.roomSizes } : p)));
    return { ok: true, scene: JSON.parse(JSON.stringify(target)), size: entry.size ? { ...entry.size } : { ...size } };
  }

  return {
    // Returns { ok: true, project } or { ok: false, errors }.
    create(input) {
      // M6: input.template (a template id) makes a project with that one room, its size and its scene.
      if (input && typeof input === 'object' && input.template) {
        const tpl = getTemplate(input.template);
        if (!tpl) return { ok: false, errors: { start: 'Template not found.' } };
        const named = validate({ name: input.name, rooms: [tpl.room] });
        if (!named.ok) return { ok: false, errors: named.errors };
        const made = this.create({ name: input.name, rooms: [tpl.room] });
        this.setRoomSize(made.project.id, tpl.room, tpl.size);
        this.updateScene(made.project.id, tpl.room, () => tpl.scene);
        dropHistory(made.project.id);
        return { ok: true, project: this.get(made.project.id) };
      }
      const check = validate(input);
      if (!check.ok) return { ok: false, errors: check.errors };
      const list = read();
      let id = newId();
      while (RESERVED_IDS.includes(id) || list.some((p) => p.id === id)) id = newId();
      const project = { id, name: check.value.name, rooms: check.value.rooms, createdAt: now(), scenes: {}, roomSizes: {}, inspiration: {} };
      write([...list, project]);
      return { ok: true, project: copy(project) };
    },
    list() { return read().map(copy); },
    get(id) {
      if (typeof id !== 'string') return null;
      const found = read().find((p) => p.id === id);
      return found ? copy(found) : null;
    },
    // M2: the saved size of one room as { w, l, h }, or null when none is saved. A sample gives its fixed demo size. Never writes.
    getRoomSize(id, room) {
      if (typeof id !== 'string' || !ROOM_IDS.includes(room)) return null;
      if (isSampleId(id)) return sampleSize(id, room);
      const found = read().find((p) => p.id === id);
      const size = found && found.roomSizes ? found.roomSizes[room] : null;
      return size ? { ...size } : null;
    },
    // M2: checks and saves the size of one room of a stored project. Returns { ok: true, size } or { ok: false, errors }.
    // errors holds w, l and h messages, or a single `project` message (sample, unknown project, room the project does not have).
    setRoomSize(id, room, input) {
      if (typeof id === 'string' && isSampleId(id)) return { ok: false, errors: { project: 'Sample sizes are fixed. Make your own copy to edit.' } };
      const list = read();
      const found = typeof id === 'string' ? list.find((p) => p.id === id) : null;
      if (!found) return { ok: false, errors: { project: 'Project not found.' } };
      if (!ROOM_IDS.includes(room) || !found.rooms.includes(room)) return { ok: false, errors: { project: 'This project does not have that room.' } };
      const check = validateSize(input);
      if (!check.ok) return { ok: false, errors: check.errors };
      // M3: items that fall outside the new size are moved inside. An item bigger than the new room stops the save.
      const scene = found.scenes && found.scenes[room];
      // M8: a wall that would fall outside the new size stops the save, and the message names the wall.
      const badWall = scene ? firstWallOutside(scene.walls, check.value) : null;
      if (badWall) return { ok: false, errors: { project: `${wallLabel(badWall.wall, badWall.n)} would be outside this room size. Delete it or choose a bigger size.` } };
      const moved = scene ? clampScene(scene, check.value) : null;
      if (moved && !moved.ok) return { ok: false, errors: { project: 'An item is bigger than this room size. Delete it or choose a bigger size.' } };
      const scenes = moved ? { ...found.scenes, [room]: moved.scene } : found.scenes;
      write(list.map((p) => (p.id === id ? { ...p, roomSizes: { ...p.roomSizes, [room]: check.value }, scenes } : p)));
      dropHistory(id, room); // M6: a size change is not part of the history, and earlier scenes may no longer fit
      return { ok: true, size: { ...check.value } };
    },
    // M3: the scene of one room. A sample gives its preset scene (a copy). A stored project gives its scene, or an empty one. Unknown project or room: null.
    getScene(id, room) {
      if (typeof id !== 'string' || !SCENE_ROOMS.includes(room)) return null;
      if (isSampleId(id)) return sampleScene(id, room);
      const found = read().find((p) => p.id === id);
      if (!found || !found.rooms.includes(room)) return null;
      return found.scenes && found.scenes[room] ? JSON.parse(JSON.stringify(found.scenes[room])) : emptyScene(room);
    },
    // M3: the ONE way to change a scene (so a later Undo can hook in: options.onSceneChange gets { projectId, room, before, after } after every saved change).
    // fn gets a copy of the scene and returns the new scene, or null for "no change". The result must pass validateScene for the saved room size, or nothing is saved.
    // Returns { ok: true, scene, changed } or { ok: false, errors: { project } }.
    updateScene(id, room, fn) {
      if (typeof id === 'string' && isSampleId(id)) return { ok: false, errors: { project: 'Sample sizes are fixed. Make your own copy to edit.' } };
      const list = read();
      const found = typeof id === 'string' ? list.find((p) => p.id === id) : null;
      if (!found) return { ok: false, errors: { project: 'Project not found.' } };
      if (!SCENE_ROOMS.includes(room) || !found.rooms.includes(room)) return { ok: false, errors: { project: 'This project does not have that room.' } };
      const size = found.roomSizes && found.roomSizes[room] ? found.roomSizes[room] : null;
      if (!size) return { ok: false, errors: { project: 'Set the room size first.' } };
      const before = found.scenes && found.scenes[room] ? JSON.parse(JSON.stringify(found.scenes[room])) : emptyScene(room);
      let after = typeof fn === 'function' ? fn(JSON.parse(JSON.stringify(before))) : null;
      if (!after) return { ok: true, scene: before, changed: false };
      after = JSON.parse(JSON.stringify(after));
      const check = validateScene(after, size);
      if (!check.ok || after.room !== room) return { ok: false, errors: { project: `The change was not saved: ${check.errors[0] || 'wrong room'}` } };
      write(list.map((p) => (p.id === id ? { ...p, scenes: { ...p.scenes, [room]: after } } : p)));
      const h = hist(id, room); h.undo.push({ scene: before }); keep(h.undo); h.redo = []; // M6: the one place a scene change is recorded
      if (typeof options.onSceneChange === 'function') { try { options.onSceneChange({ projectId: id, room, before, after: JSON.parse(JSON.stringify(after)) }); } catch { /* a hook must never break saving */ } }
      return { ok: true, scene: after, changed: true };
    },
    // M4: the inspiration choices of a project, { cardId: rating }. A sample has none. Never writes.
    getInspiration(id) {
      if (typeof id !== 'string' || isSampleId(id)) return {};
      const found = read().find((p) => p.id === id);
      return found ? { ...(found.inspiration || {}) } : {};
    },
    // M4: one choice per card. Choosing the same rating again clears it. Returns { ok: true, rating } (rating is null when cleared) or { ok: false, errors: { project } }.
    rateInspiration(id, cardId, rating) {
      if (typeof id === 'string' && isSampleId(id)) return { ok: false, errors: { project: 'Sample project. Make my own copy to edit.' } };
      const list = read();
      const found = typeof id === 'string' ? list.find((p) => p.id === id) : null;
      if (!found) return { ok: false, errors: { project: 'Project not found.' } };
      if (!INSPIRATION.some((c) => c.id === cardId)) return { ok: false, errors: { project: 'Unknown card.' } };
      if (!RATINGS.some((r) => r.id === rating)) return { ok: false, errors: { project: 'Unknown choice.' } };
      const now = { ...(found.inspiration || {}) };
      if (now[cardId] === rating) delete now[cardId]; else now[cardId] = rating;
      write(list.map((p) => (p.id === id ? { ...p, inspiration: now } : p)));
      return { ok: true, rating: now[cardId] || null };
    },
    // M9: Change plan. Saves a new room size and the scene scaled to it together, as ONE history entry that also carries the old size.
    // Returns { ok: true, size, scene, text } or { ok: false, errors: { w?, l?, h?, project? } }. A sample cannot be changed; the room needs a saved size.
    changePlan(id, room, input) {
      if (typeof id === 'string' && isSampleId(id)) return { ok: false, errors: { project: 'Make my own copy to change the plan' } };
      const list = read();
      const found = typeof id === 'string' ? list.find((p) => p.id === id) : null;
      if (!found) return { ok: false, errors: { project: 'Project not found.' } };
      if (!SCENE_ROOMS.includes(room) || !found.rooms.includes(room)) return { ok: false, errors: { project: 'This project does not have that room.' } };
      const oldSize = found.roomSizes && found.roomSizes[room] ? found.roomSizes[room] : null;
      if (!oldSize) return { ok: false, errors: { project: 'Set the room size in Plan first' } };
      const check = validateSize(input);
      if (!check.ok) return { ok: false, errors: check.errors };
      const before = found.scenes && found.scenes[room] ? JSON.parse(JSON.stringify(found.scenes[room])) : emptyScene(room);
      const scaled = scalePlan(oldSize, check.value, before);
      if (!scaled.ok) return { ok: false, errors: { project: scaled.text } };
      write(list.map((p) => (p.id === id ? { ...p, roomSizes: { ...p.roomSizes, [room]: check.value }, scenes: { ...p.scenes, [room]: scaled.scene } } : p)));
      const h = hist(id, room); h.undo.push({ scene: before, size: { ...oldSize } }); keep(h.undo); h.redo = [];
      return { ok: true, size: { ...check.value }, scene: JSON.parse(JSON.stringify(scaled.scene)), text: scaled.text };
    },
    // M6: Undo and Redo. History is per project and room, in memory only, and a sample has none.
    canUndo(id, room) { return !(typeof id === 'string' && isSampleId(id)) && (history.get(`${id}/${room}`) || { undo: [] }).undo.length > 0; },
    canRedo(id, room) { return !(typeof id === 'string' && isSampleId(id)) && (history.get(`${id}/${room}`) || { redo: [] }).redo.length > 0; },
    undo(id, room) { return stepHistory(id, room, 'undo'); },
    redo(id, room) { return stepHistory(id, room, 'redo'); },
    // M6: renames a stored project. The name is trimmed, 1 to 60 characters. A sample cannot be renamed.
    rename(id, name) {
      if (typeof id === 'string' && isSampleId(id)) return { ok: false, errors: { project: 'Sample project. Make my own copy to edit.' } };
      const list = read();
      const found = typeof id === 'string' ? list.find((p) => p.id === id) : null;
      if (!found) return { ok: false, errors: { project: 'Project not found.' } };
      const check = validate({ name, rooms: found.rooms });
      if (check.errors.name) return { ok: false, errors: { name: check.errors.name } };
      write(list.map((p) => (p.id === id ? { ...p, name: check.value.name } : p)));
      return { ok: true, name: check.value.name };
    },
    // M2: "Make my own copy" of Apartment or Villa. A new stored project named "Copy of <name>" with the same rooms and sizes. M3: and the same scenes.
    copySample(sampleId) {
      const sample = PROJECTS.find((p) => p.id === sampleId);
      if (!sample) return { ok: false, errors: { project: 'Sample not found.' } };
      const made = this.create({ name: `Copy of ${sample.name}`, rooms: sample.rooms });
      if (!made.ok) return made;
      for (const room of sample.rooms) {
        this.setRoomSize(made.project.id, room, sample.roomSizes[room]);
        this.updateScene(made.project.id, room, () => sampleScene(sample.id, room));
      }
      dropHistory(made.project.id); // M6: the copy starts with no history
      const theme = sampleTheme(sample.id);
      if (theme) write(read().map((p) => (p.id === made.project.id ? { ...p, theme } : p))); // M11: the copy keeps the theme of its sample
      return { ok: true, project: this.get(made.project.id) };
    },
    // Returns true when a stored project was removed. The sample and any unknown id return false.
    remove(id) {
      const list = read();
      if (typeof id !== 'string' || !list.some((p) => p.id === id)) return false;
      write(list.filter((p) => p.id !== id));
      dropHistory(id);
      return true;
    },
    // M5: forgets the list held in memory (used by resetAll).
    clearMemory() { memory = []; writeFailed = false; history.clear(); },
    // True when the last storage access failed and the list is kept in memory only.
    get inMemory() { return usingMemory; },
  };
}

const store = createStore();
export const create = (input) => store.create(input);
export const list = () => store.list();
export const get = (id) => store.get(id);
export const remove = (id) => { const removed = store.remove(id); if (removed) clearChatFor(id); return removed; };
export const isSample = (id) => typeof id === 'string' && isSampleId(id);
export const getRoomSize = (id, room) => store.getRoomSize(id, room);
export const setRoomSize = (id, room, input) => store.setRoomSize(id, room, input);
export const getScene = (id, room) => store.getScene(id, room);
export const getInspiration = (id) => store.getInspiration(id);
export const rateInspiration = (id, cardId, rating) => store.rateInspiration(id, cardId, rating);
export const updateScene = (id, room, fn) => store.updateScene(id, room, fn);
export const canUndo = (id, room) => store.canUndo(id, room);
export const canRedo = (id, room) => store.canRedo(id, room);
export const changePlan = (id, room, input) => store.changePlan(id, room, input);
export const undo = (id, room) => store.undo(id, room);
export const redo = (id, room) => store.redo(id, room);
export const rename = (id, name) => store.rename(id, name);
export const copySample = (sampleId) => store.copySample(sampleId);
export const inMemory = () => store.inMemory;

// M5: "Reset demo data". Removes every browser storage key that starts with "dfy." (and only those), then forgets what the stores hold in memory.
// Other keys (for example the theme and ribbon choices, which use the "designforyou." names) are left alone. Returns the list of removed keys.
export const RESET_PREFIX = 'dfy.';
export function resetAll(storage = browserStorage()) {
  const removed = [];
  if (storage) {
    try {
      const keys = [];
      const count = Number(storage.length) || 0;
      for (let i = 0; i < count; i += 1) { const k = storage.key(i); if (typeof k === 'string') keys.push(k); }
      for (const k of keys) if (k.startsWith(RESET_PREFIX)) { try { storage.removeItem(k); removed.push(k); } catch { /* a key that cannot be removed stays */ } }
    } catch { /* storage is not readable: only the memory is cleared */ }
  }
  store.clearMemory();
  clearProfileMemory();
  clearTemplateMemory();
  clearGhostMemory();
  clearChatMemory();
  resetAllSamples(); // M15: the in-memory sample copies go too
  return removed;
}
