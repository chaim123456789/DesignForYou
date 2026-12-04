import sampleScenesRaw from '../config/sample-scenes.json?v=C12' with { type: 'json' };

// B1 shell data. Plain lists, so later categories can change them without touching the screens (rule 7).
// Workspace boxes are region names only. No ribbon tab, step or agent is named here.
export const PROJECTS = [
  { id: 'apartment', name: 'Apartment', style: 'warm timeless', rooms: ['living', 'bedroom'], roomSizes: { living: { w: 5.0, l: 4.0, h: 2.6 }, bedroom: { w: 4.0, l: 3.5, h: 2.6 } } },
  { id: 'villa', name: 'Villa', style: 'dark luxury', rooms: ['living', 'bedroom'], roomSizes: { living: { w: 7.5, l: 5.5, h: 3.0 }, bedroom: { w: 5.0, l: 4.5, h: 2.8 } } },
];

export const ROOMS = [
  { id: 'living', name: 'Living' },
  { id: 'bedroom', name: 'Bedroom' },
];

// C2: PROJECTS above are the fixed B1 entries. They stay routable but are never listed and never stored. Saved projects come from project-store.js.
// The sample entry on Home is static under the reserved id sample-living, Living only. It is never written to the store and cannot be deleted.
export const SAMPLE = { id: 'sample-living', name: 'Sample Living project', rooms: ['living'], room: 'living', label: 'Open sample Living project', roomSizes: { living: { w: 5.0, l: 4.0, h: 2.6 } } };

// M2: Apartment, Villa and the Home sample are samples: fixed demo sizes, never stored, never edited. A stored project can never use these ids.
export const isSampleId = (id) => PROJECTS.some((p) => p.id === id) || id === SAMPLE.id;
export const sampleSize = (id, room) => {
  const entry = PROJECTS.find((p) => p.id === id) || (id === SAMPLE.id ? SAMPLE : null);
  const size = entry && entry.roomSizes ? entry.roomSizes[room] : null;
  return size ? { ...size } : null;
};

// C1: the top nav on Home and the two Home cards. Profile and Settings are placeholder pages with a title only.
export const NAV = [
  { id: 'profile', label: 'Profile' },
  { id: 'projects', label: 'Projects' },
  { id: 'settings', label: 'Settings' },
];
export const CARD_TEXT = {
  profile: 'Start your profile',
  profileEdit: 'Edit your profile',
  createFirst: 'Create your first project',
  create: 'Create a project',
  yourProjects: 'Your projects',
};

// One line for an empty step frame. The step name comes from docs/config/steps.json.
export const stepNote = (label) => `${label}: placeholder, built later`;

export const PLACEHOLDER_TEXT = 'Placeholder — built later';

export const WORKSPACE_BOXES = [
  { id: 'ribbon', label: 'Ribbon' },
  { id: 'steps', label: 'Steps bar' },
  { id: 'view', label: '2D/3D area' },
  { id: 'agents', label: 'Agents' },
  { id: 'chat', label: 'Chat' },
  { id: 'libraries', label: 'Libraries' },
];

// M3: the preset scene of each sample room (docs/config/sample-scenes.json). Read-only static data. sample-living uses the Apartment living scene.
// A copy of a scene that shares nothing with the original: items, finishes and walls (M8).
export function cloneScene(scene) {
  const out = { ...scene, items: scene.items.map((i) => ({ ...i })) };
  if (scene.finishes) out.finishes = { ...scene.finishes };
  if (Array.isArray(scene.walls)) out.walls = scene.walls.map((w) => ({ ...w }));
  return out;
}

export function sampleScene(id, room) {
  const key = id === SAMPLE.id ? 'apartment' : id;
  const scene = sampleScenesRaw[key] && sampleScenesRaw[key][room];
  const entry = id === SAMPLE.id ? SAMPLE : PROJECTS.find((p) => p.id === id);
  if (!scene || !entry || !entry.rooms.includes(room)) return null;
  return cloneScene(scene);
}

// M5: the Preferred style choices on the Profile page. `suggests` is the sample project that matches the style (null for "Not sure yet").
export const PROFILE_STYLES = [
  { id: 'warm-timeless', label: 'Warm timeless', suggests: 'apartment' },
  { id: 'dark-luxury', label: 'Dark luxury', suggests: 'villa' },
  { id: 'not-sure', label: 'Not sure yet', suggests: null },
];
