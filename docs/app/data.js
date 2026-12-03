// B1 shell data. Plain lists, so later categories can change them without touching the screens (rule 7).
// Workspace boxes are region names only. No ribbon tab, step or agent is named here.
export const PROJECTS = [
  { id: 'apartment', name: 'Apartment', style: 'warm timeless' },
  { id: 'villa', name: 'Villa', style: 'dark luxury' },
];

export const ROOMS = [
  { id: 'living', name: 'Living' },
  { id: 'bedroom', name: 'Bedroom' },
];

// C1: the sample entry on Home. The sample is the Apartment project, Living room only. It is a local static entry; nothing is fetched.
export const SAMPLE = { id: 'apartment', room: 'living', label: 'Open sample Living project' };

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
