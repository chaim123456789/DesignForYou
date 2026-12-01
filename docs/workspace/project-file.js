// The project file (workspace fixes F6): what "Download project as a file" writes and "Open a project file" reads. Pure functions: no page code, no
// storage, no network. The file is made and read in this browser; nothing is sent anywhere.
//
// What the file holds: the name, floors and rooms with their sizes, the notes (overall and per room), the brief, the taste answers, the items and the
// placed objects. It does NOT hold images (an image stays in the browser until the page is closed) and it does not hold the design team's run: that
// is made again by running the team on the opened project.
//
// Reading is strict. The text must be JSON in this file's own shape, and every part is added back through the same functions the screens use, so
// every limit (lengths, counts, sizes) is checked again and a file can never put the project in a state the screens could not make.
export const PROJECT_FORMAT = 'designforyou-project';
export const PROJECT_VERSION = 1;
export const FILE_NAME = 'designforyou-project.json';
export const MAX_FILE_BYTES = 1000000; // 1 MB: a project is a few kilobytes
const MAX_TASTE_ENTRIES = 40;
const MAX_TASTE_TEXT = 100;

const plain = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const text = (value) => (typeof value === 'string' ? value : '');

// ---- What a project looks like on the Project page ----------------------------------------------------------------------------------------

// state: the visitor's project (docs/intake/state.js). Returns { name, floors: [{ name, rooms: [{ name, width, depth }] }] } in metres.
export function summaryOfState(state) {
  return {
    name: state.name,
    floors: state.floors.map((floor) => ({ name: floor.name, rooms: floor.rooms.map((room) => ({ name: room.name, width: room.width, depth: room.depth })) })),
  };
}

// run: the run data the 3D view shows (the sample, or the visitor's own).
export function summaryOfRun(run, name) {
  return {
    name,
    floors: run.floors.map((floor) => ({ name: floor.name, rooms: floor.rooms.map((room) => ({ name: room.name, width: room.width, depth: room.depth })) })),
  };
}

// The version history, newest last: [{ number, text }]. Version 0 is the state before any change.
export function historyOfRun(run) {
  if (!run || !Array.isArray(run.versions)) return [];
  return run.versions.map((v, index) => ({ number: index + 1, text: text(v && v.sentence) || 'A change was made.' }));
}

// ---- Writing --------------------------------------------------------------------------------------------------------------------------

// Returns the file's text. savedAt: an ISO date string (the page passes the time now).
export function writeProjectFile(state, savedAt) {
  const strip = (layer) => ({ notes: [...layer.notes], images: [] });
  const overrides = {};
  for (const [roomId, layer] of Object.entries(state.overrides)) overrides[roomId] = strip(layer);
  const file = {
    format: PROJECT_FORMAT,
    version: PROJECT_VERSION,
    savedAt,
    note: 'A DesignForYou project. Images are not included. Plans are concept designs, not construction documents.',
    project: {
      name: state.name,
      floors: state.floors.map((f) => ({ id: f.id, name: f.name, rooms: f.rooms.map((r) => ({ id: r.id, name: r.name, width: r.width, depth: r.depth })) })),
      overall: strip(state.overall),
      overrides,
      brief: state.brief,
      tasteAnswers: { ...state.tasteAnswers },
      removedTags: [...state.removedTags],
      items: state.items.map((i) => ({ text: i.text, room: i.room, status: i.status, tag: i.tag })),
      placed: state.placed.map((p) => ({ type: p.type, name: p.name, room: p.room, status: p.status, x: p.x, y: p.y, width: p.width, depth: p.depth, turn: p.turn })),
    },
  };
  return `${JSON.stringify(file, null, 2)}\n`;
}

// ---- Reading --------------------------------------------------------------------------------------------------------------------------

// api: docs/intake/state.js. Returns { ok: true, state, savedAt } or { ok: false, message }. Never throws.
export function readProjectFile(fileText, api) {
  const fail = (message) => ({ ok: false, message });
  try {
    if (typeof fileText !== 'string' || fileText.length === 0) return fail('That file is empty.');
    if (fileText.length > MAX_FILE_BYTES) return fail('That file is too big to be a DesignForYou project.');
    let data;
    try { data = JSON.parse(fileText); } catch { return fail('That file is not a DesignForYou project file (it is not readable text in the right form).'); }
    if (!plain(data) || data.format !== PROJECT_FORMAT) return fail('That file is not a DesignForYou project file.');
    if (data.version !== PROJECT_VERSION) return fail('That project file is from a different version of DesignForYou and cannot be opened here.');
    const p = data.project;
    if (!plain(p) || !Array.isArray(p.floors)) return fail('That project file has no floors list.');

    const state = api.createState();
    const named = api.setProjectName(state, text(p.name));
    if (!named.ok) return fail(`The project name in the file cannot be used: ${named.message}`);
    const roomIds = new Map(); // the id in the file -> the new id
    for (const floor of p.floors) {
      if (!plain(floor) || !Array.isArray(floor.rooms)) return fail('A floor in the file is not in the right form.');
      const added = api.addFloor(state, text(floor.name));
      if (!added.ok) return fail(`A floor in the file cannot be used: ${added.message}`);
      for (const room of floor.rooms) {
        if (!plain(room)) return fail('A room in the file is not in the right form.');
        const r = api.addRoom(state, added.id, text(room.name), room.width, room.depth);
        if (!r.ok) return fail(`A room in the file cannot be used: ${r.message}`);
        if (typeof room.id === 'string') roomIds.set(room.id, r.id);
      }
    }
    const layerOf = (key) => (key === 'overall' ? 'overall' : roomIds.get(key));
    const addNotes = (layer, notes, what) => {
      if (notes === undefined) return null;
      if (!Array.isArray(notes)) return `${what} in the file is not a list.`;
      for (const note of notes) {
        const r = api.addNote(state, layer, text(note));
        if (!r.ok) return `A note in the file cannot be used: ${r.message}`;
      }
      return null;
    };
    if (p.overall !== undefined) {
      if (!plain(p.overall)) return fail('The overall notes in the file are not in the right form.');
      const problem = addNotes('overall', p.overall.notes, 'The overall notes');
      if (problem) return fail(problem);
    }
    if (p.overrides !== undefined) {
      if (!plain(p.overrides)) return fail('The room notes in the file are not in the right form.');
      for (const [key, layer] of Object.entries(p.overrides)) {
        const target = layerOf(key);
        if (!target || !plain(layer)) return fail('A room note list in the file does not match a room.');
        const problem = addNotes(target, layer.notes, 'A room\'s notes');
        if (problem) return fail(problem);
      }
    }
    if (p.brief !== undefined) {
      const r = api.setBrief(state, text(p.brief));
      if (!r.ok) return fail(`The brief in the file cannot be used: ${r.message}`);
    }
    if (p.tasteAnswers !== undefined) {
      if (!plain(p.tasteAnswers) || Object.keys(p.tasteAnswers).length > MAX_TASTE_ENTRIES) return fail('The taste answers in the file are not in the right form.');
      for (const [key, value] of Object.entries(p.tasteAnswers)) {
        if (typeof value !== 'string' || value.length > MAX_TASTE_TEXT || key.length > MAX_TASTE_TEXT || key === '__proto__') return fail('A taste answer in the file is not in the right form.');
        state.tasteAnswers[key] = value;
      }
    }
    if (p.removedTags !== undefined) {
      if (!Array.isArray(p.removedTags) || p.removedTags.length > MAX_TASTE_ENTRIES || p.removedTags.some((t) => typeof t !== 'string' || t.length > MAX_TASTE_TEXT)) return fail('The removed tags in the file are not in the right form.');
      state.removedTags = [...p.removedTags];
    }
    if (p.items !== undefined) {
      if (!Array.isArray(p.items)) return fail('The items in the file are not a list.');
      for (const item of p.items) {
        if (!plain(item)) return fail('An item in the file is not in the right form.');
        const r = api.addItem(state, { text: item.text, room: roomIds.get(item.room), status: item.status, tag: item.tag });
        if (!r.ok) return fail(`An item in the file cannot be used: ${r.message}`);
      }
    }
    if (p.placed !== undefined) {
      if (!Array.isArray(p.placed)) return fail('The placed objects in the file are not a list.');
      for (const object of p.placed) {
        if (!plain(object)) return fail('A placed object in the file is not in the right form.');
        const r = api.addPlaced(state, { type: object.type, name: object.name, room: roomIds.get(object.room), status: object.status, x: object.x, y: object.y, width: object.width, depth: object.depth });
        if (!r.ok) return fail(`A placed object in the file cannot be used: ${r.message}`);
        // The width and depth in the file are already the turned ones, so the turn is only written back, not applied again.
        if ([0, 90, 180, 270].includes(object.turn)) state.placed.find((o) => o.id === r.id).turn = object.turn;
      }
    }
    return { ok: true, state, savedAt: typeof data.savedAt === 'string' ? data.savedAt : '' };
  } catch (error) {
    return fail(`That file could not be read: ${error && error.message ? error.message : 'unknown problem'}.`);
  }
}
