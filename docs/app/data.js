// B1 shell data. Plain lists, so later categories can change them without touching the screens (rule 7).
// Workspace boxes are region names only. No ribbon tab, step or agent is named here.
export const PROJECTS = [
  { id: 'apartment', name: 'Apartment', style: 'warm timeless', rooms: ['living', 'bedroom'] },
  { id: 'villa', name: 'Villa', style: 'dark luxury', rooms: ['living', 'bedroom'] },
];

export const ROOMS = [
  { id: 'living', name: 'Living' },
  { id: 'bedroom', name: 'Bedroom' },
];

// C2: PROJECTS above are the fixed B1 entries. They stay routable but are never listed and never stored. Saved projects come from project-store.js.
// The sample entry on Home is static under the reserved id sample-living, Living only. It is never written to the store and cannot be deleted.
export const SAMPLE = { id: 'sample-living', name: 'Sample Living project', rooms: ['living'], room: 'living', label: 'Open sample Living project' };

// C1: the top nav on Home and the two Home cards. Profile and Settings are placeholder pages with a title only.
export const NAV = [
  { id: 'profile', label: 'Profile' },
  { id: 'projects', label: 'Projects' },
  { id: 'settings', label: 'Settings' },
];
export const CARD_TEXT = {
  profile: 'Start your profile',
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
