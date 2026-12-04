// M6 Export. buildExport is a pure function: a project in, the file content out. No page, no storage, no network.
// The file is { app: "DesignForYou", exportVersion: 1, project: { name, rooms, roomSizes, scenes } }.
import { PROJECTS, SAMPLE, isSampleId, sampleScene, sampleSize } from './data.js?v=C14';
import { get as storedProject } from './project-store.js?v=C14';
import { emptyScene } from './scene.js?v=C14';

export const EXPORT_VERSION = 1;
const copy = (v) => JSON.parse(JSON.stringify(v));

// project: { name, rooms, roomSizes, scenes }. Only the rooms the project has are written. A room with no scene gets an empty one; a room with no size has none.
export function buildExport(project) {
  const p = project && typeof project === 'object' ? project : {};
  const rooms = Array.isArray(p.rooms) ? [...p.rooms] : [];
  const roomSizes = {};
  const scenes = {};
  for (const room of rooms) {
    if (p.roomSizes && p.roomSizes[room]) roomSizes[room] = { ...p.roomSizes[room] };
    scenes[room] = p.scenes && p.scenes[room] ? copy(p.scenes[room]) : emptyScene(room);
  }
  return { app: 'DesignForYou', exportVersion: EXPORT_VERSION, project: { name: typeof p.name === 'string' ? p.name : '', rooms, roomSizes, scenes } };
}

// The project record for an id: a stored project, or a sample with its fixed sizes and preset scenes. Null when unknown.
export function projectRecord(id) {
  if (isSampleId(id)) {
    const entry = id === SAMPLE.id ? SAMPLE : PROJECTS.find((p) => p.id === id);
    const roomSizes = {}; const scenes = {};
    for (const room of entry.rooms) { roomSizes[room] = sampleSize(id, room); scenes[room] = sampleScene(id, room); }
    return { name: entry.name, rooms: [...entry.rooms], roomSizes, scenes };
  }
  const found = storedProject(id);
  return found ? { name: found.name, rooms: found.rooms, roomSizes: found.roomSizes, scenes: found.scenes } : null;
}

// A file name that is safe on common systems: "<project name>.json". Characters that cannot be in a file name become spaces.
export function exportFileName(name) {
  const base = String(name || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^\.+/, '');
  return `${base || 'project'}.json`;
}

// { fileName, text } for an id, or null.
export function exportFor(id) {
  const record = projectRecord(id);
  if (!record) return null;
  return { fileName: exportFileName(record.name), text: `${JSON.stringify(buildExport(record), null, 2)}\n` };
}
