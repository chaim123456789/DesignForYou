// B1 hash routes: #/home, #/profile, #/projects, #/settings, #/project/<id>, #/workspace/<id>/<room>.
// Pure functions, no browser needed. An unknown project or room gives { name: 'notfound' }.
import { PROJECTS, ROOMS, SAMPLE } from './data.js?v=C12';
import { get as storedProject } from './project-store.js?v=C12';

// A saved project, or one of the fixed entries (the sample and the two B1 projects). Anything else is null.
export const projectById = (id) => storedProject(id) || PROJECTS.find((p) => p.id === id) || (id === SAMPLE.id ? SAMPLE : null);
export const roomById = (id) => ROOMS.find((r) => r.id === id) || null;

export function parseHash(hash) {
  const [path, query] = String(hash || '').replace(/^#\/?/, '').split('?');
  const parts = path.split('/').filter(Boolean);
  const [first, a, b] = parts;
  if (!first || (first === 'home' && parts.length === 1)) return { name: 'home' };
  if (first === 'projects' && parts.length === 1) return query === 'new' ? { name: 'projects', create: true } : { name: 'projects' };
  if ((first === 'profile' || first === 'settings') && parts.length === 1) return { name: first };
  if (first === 'project' && parts.length === 2) return projectById(a) ? { name: 'project', project: a } : { name: 'notfound', what: 'project' };
  if (first === 'workspace' && parts.length === 3 && roomById(b)) {
    const project = projectById(a);
    if (!project) return { name: 'notfound', what: 'project' };
    if (project.rooms.includes(b)) return { name: 'workspace', project: a, room: b };
  }
  return { name: 'notfound' };
}

export function toHash(route) {
  switch (route.name) {
    case 'projects': return route.create ? '#/projects?new' : '#/projects';
    case 'profile': return '#/profile';
    case 'settings': return '#/settings';
    case 'project': return `#/project/${route.project}`;
    case 'workspace': return `#/workspace/${route.project}/${route.room}`;
    default: return '#/home';
  }
}

// One level up. Home and "not found" go to home.
export function parentRoute(route) {
  if (route.name === 'workspace') return { name: 'project', project: route.project };
  if (route.name === 'project') return { name: 'projects' };
  if (route.name === 'projects' || route.name === 'profile' || route.name === 'settings') return { name: 'home' };
  return { name: 'home' };
}

// Path from Home down to this screen. The last item is the current screen (no link).
export function breadcrumb(route) {
  const trail = [];
  for (let r = route; ; r = parentRoute(r)) {
    trail.unshift(r);
    if (r.name === 'home') break;
  }
  if (route.name === 'notfound') trail.push(route);
  return trail.map((r, i) => ({ label: crumbLabel(r), hash: toHash(r), current: i === trail.length - 1 }));
}

function crumbLabel(r) {
  if (r.name === 'home') return 'Home';
  if (r.name === 'projects') return 'Projects';
  if (r.name === 'profile') return 'Profile';
  if (r.name === 'settings') return 'Settings';
  if (r.name === 'project') return projectById(r.project).name;
  if (r.name === 'workspace') return roomById(r.room).name;
  return 'Not found';
}
