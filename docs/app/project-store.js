// C2 project store: create, list, get, remove. Projects live in this browser only (localStorage, key dfy.projects.v1).
// Every storage access is wrapped in try/catch. When storage is missing or refuses, the store keeps the list in memory and nothing crashes.
// A project is { id, name, rooms, createdAt, scenes, roomSizes }. scenes is an empty object here; a later task owns what goes in it.
// roomSizes is { living: { w, l, h }, bedroom: { ... } } in metres, one entry per room once a size is saved. No outside connections.
export const STORAGE_KEY = 'dfy.projects.v1';
import { PROJECTS, isSampleId, sampleSize } from './data.js?v=C4';
import { validateSize, cleanSize } from './room-size.js?v=C4';

export const ROOM_IDS = ['living', 'bedroom'];
export const NAME_MAX = 60;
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

const clean = (p) => ({
  id: p.id,
  name: p.name,
  rooms: ROOM_IDS.filter((r) => p.rooms.includes(r)),
  createdAt: typeof p.createdAt === 'string' ? p.createdAt : '',
  scenes: p.scenes && typeof p.scenes === 'object' && !Array.isArray(p.scenes) ? p.scenes : {},
  roomSizes: cleanSizes(p.roomSizes, p.rooms),
});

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

const copy = (p) => ({ ...p, rooms: [...p.rooms], scenes: { ...p.scenes }, roomSizes: Object.fromEntries(Object.entries(p.roomSizes || {}).map(([k, v]) => [k, { ...v }])) });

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

  return {
    // Returns { ok: true, project } or { ok: false, errors }.
    create(input) {
      const check = validate(input);
      if (!check.ok) return { ok: false, errors: check.errors };
      const list = read();
      let id = newId();
      while (RESERVED_IDS.includes(id) || list.some((p) => p.id === id)) id = newId();
      const project = { id, name: check.value.name, rooms: check.value.rooms, createdAt: now(), scenes: {}, roomSizes: {} };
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
      write(list.map((p) => (p.id === id ? { ...p, roomSizes: { ...p.roomSizes, [room]: check.value } } : p)));
      return { ok: true, size: { ...check.value } };
    },
    // M2: "Make my own copy" of Apartment or Villa. A new stored project named "Copy of <name>" with the same rooms and sizes, empty scenes.
    copySample(sampleId) {
      const sample = PROJECTS.find((p) => p.id === sampleId);
      if (!sample) return { ok: false, errors: { project: 'Sample not found.' } };
      const made = this.create({ name: `Copy of ${sample.name}`, rooms: sample.rooms });
      if (!made.ok) return made;
      for (const room of sample.rooms) this.setRoomSize(made.project.id, room, sample.roomSizes[room]);
      return { ok: true, project: this.get(made.project.id) };
    },
    // Returns true when a stored project was removed. The sample and any unknown id return false.
    remove(id) {
      const list = read();
      if (typeof id !== 'string' || !list.some((p) => p.id === id)) return false;
      write(list.filter((p) => p.id !== id));
      return true;
    },
    // True when the last storage access failed and the list is kept in memory only.
    get inMemory() { return usingMemory; },
  };
}

const store = createStore();
export const create = (input) => store.create(input);
export const list = () => store.list();
export const get = (id) => store.get(id);
export const remove = (id) => store.remove(id);
export const getRoomSize = (id, room) => store.getRoomSize(id, room);
export const setRoomSize = (id, room, input) => store.setRoomSize(id, room, input);
export const copySample = (sampleId) => store.copySample(sampleId);
export const inMemory = () => store.inMemory;
