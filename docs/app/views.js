// B1 screens as HTML text. Every value comes from the fixed lists in data.js and is escaped anyway.
import { PROJECTS, ROOMS, WORKSPACE_BOXES, PLACEHOLDER_TEXT } from './data.js?v=B1';
import { breadcrumb, projectById, roomById, toHash } from './routes.js?v=B1';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function breadcrumbHtml(route) {
  const items = breadcrumb(route).map((c) => (c.current
    ? `<li aria-current="page">${esc(c.label)}</li>`
    : `<li><a href="${esc(c.hash)}">${esc(c.label)}</a></li>`));
  return `<ol>${items.join('')}</ol>`;
}

export function screenHtml(route) {
  if (route.name === 'home') {
    return `<h1 id="screen-heading" tabindex="-1">DesignForYou</h1>
<p class="lead">Picture the room. We build it.</p>
<a class="app-button" id="open-projects" href="${toHash({ name: 'projects' })}">Open projects</a>`;
  }
  if (route.name === 'projects') {
    const cards = PROJECTS.map((p) => `<li><a class="app-card" data-project="${esc(p.id)}" href="${toHash({ name: 'project', project: p.id })}"><strong>${esc(p.name)}</strong><span>${esc(p.style)}</span></a></li>`);
    return `<h1 id="screen-heading" tabindex="-1">Projects</h1><ul class="app-cards" id="project-list">${cards.join('')}</ul>`;
  }
  if (route.name === 'project') {
    const project = projectById(route.project);
    const cards = ROOMS.map((r) => `<li><a class="app-card" data-room="${esc(r.id)}" href="${toHash({ name: 'workspace', project: project.id, room: r.id })}"><strong>${esc(r.name)}</strong></a></li>`);
    return `<h1 id="screen-heading" tabindex="-1">${esc(project.name)}</h1><ul class="app-cards" id="room-list">${cards.join('')}</ul>`;
  }
  if (route.name === 'workspace') {
    const project = projectById(route.project);
    const room = roomById(route.room);
    const boxes = WORKSPACE_BOXES.map((b) => `<section class="ws-box ws-${esc(b.id)}" data-box="${esc(b.id)}" aria-label="${esc(b.label)}"><h2>${esc(b.label)}</h2><p>${esc(PLACEHOLDER_TEXT)}</p></section>`);
    return `<h1 id="screen-heading" tabindex="-1">${esc(project.name)}: ${esc(room.name)}</h1><div class="workspace-grid" id="workspace-grid">${boxes.join('')}</div>`;
  }
  return `<h1 id="screen-heading" tabindex="-1">Page not found</h1><a class="app-button" href="#/home">Go to Home</a>`;
}
