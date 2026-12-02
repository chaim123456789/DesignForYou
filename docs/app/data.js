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

export const PLACEHOLDER_TEXT = 'Placeholder — built later';

export const WORKSPACE_BOXES = [
  { id: 'ribbon', label: 'Ribbon' },
  { id: 'steps', label: 'Steps bar' },
  { id: 'view', label: '2D/3D area' },
  { id: 'agents', label: 'Agents' },
  { id: 'chat', label: 'Chat' },
  { id: 'libraries', label: 'Libraries' },
];
