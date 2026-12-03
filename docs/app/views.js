// B1 screens as HTML text. Every value comes from the fixed lists in data.js and is escaped anyway.
import { PROJECTS, ROOMS, WORKSPACE_BOXES, PLACEHOLDER_TEXT, SAMPLE, NAV, CARD_TEXT, stepNote, isSampleId } from './data.js?v=C4';
import { breadcrumb, projectById, roomById, toHash } from './routes.js?v=C4';
import { ANSWER_LATER } from './chat.js?v=C4';
import { CONFIG } from './config.js?v=C4';
import { createState } from './workspace-state.js?v=C4';
import { list as storedProjects, getRoomSize } from './project-store.js?v=C4';
import { FIELDS, sizeLabel } from './room-size.js?v=C4';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function breadcrumbHtml(route) {
  const items = breadcrumb(route).map((c) => (c.current
    ? `<li aria-current="page">${esc(c.label)}</li>`
    : `<li><a href="${esc(c.hash)}">${esc(c.label)}</a></li>`));
  return `<ol>${items.join('')}</ol>`;
}

// C2 Home: top nav, two cards, the sample entry. The saved projects come from the store; a test may pass its own list of { id, name } as savedProjects.
// Empty means the first-time state ("Create your first project"); one or more means the returning state ("Create a project" and the "Your projects" list).
function homeHtml(savedProjects) {
  const given = Array.isArray(savedProjects) ? savedProjects : (savedProjects === undefined ? storedProjects() : []);
  const saved = given.filter((p) => p && typeof p.id === 'string' && typeof p.name === 'string');
  const nav = NAV.map((n) => `<li><a href="${esc(toHash({ name: n.id }))}">${esc(n.label)}</a></li>`).join('');
  const createTitle = saved.length ? CARD_TEXT.create : CARD_TEXT.createFirst;
  const cards = `<ul class="app-cards home-cards" id="home-cards">`
    + `<li><a class="app-card" id="card-profile" href="${toHash({ name: 'profile' })}"><strong>${esc(CARD_TEXT.profile)}</strong></a></li>`
    + `<li><a class="app-card" id="card-create" href="${toHash({ name: 'projects', create: true })}"><strong>${esc(createTitle)}</strong></a></li></ul>`;
  const list = saved.length
    ? `<section id="your-projects" aria-label="${esc(CARD_TEXT.yourProjects)}"><h2>${esc(CARD_TEXT.yourProjects)}</h2><ul class="app-cards">${saved.map((p) => `<li><a class="app-card" href="${esc(toHash({ name: 'project', project: p.id }))}"><strong>${esc(p.name)}</strong></a></li>`).join('')}</ul></section>`
    : '';
  const sample = `<a class="app-button" id="open-sample" href="${toHash({ name: 'workspace', project: SAMPLE.id, room: SAMPLE.room })}">${esc(SAMPLE.label)}</a>`;
  return `<nav id="top-nav" aria-label="Main"><ul class="top-nav">${nav}</ul></nav><h1 id="screen-heading" tabindex="-1">DesignForYou</h1>\n<p class="lead">Picture the room. We build it.</p>${cards}${list}<p>${sample}</p>`;
}

// For the workspace, ctx is { state, config }. Without it the workspace is drawn in its starting state.
export function screenHtml(route, ctx = {}) {
  if (route.name === 'home') return homeHtml(ctx.savedProjects);
  if (route.name === 'profile' || route.name === 'settings') {
    const title = NAV.find((n) => n.id === route.name).label;
    return `<h1 id="screen-heading" tabindex="-1">${esc(title)}</h1><p>${esc(PLACEHOLDER_TEXT)}</p>`;
  }
  if (route.name === 'projects') return projectsHtml(route, ctx);
  if (route.name === 'project') {
    const project = projectById(route.project);
    const cards = ROOMS.filter((r) => project.rooms.includes(r.id)).map((r) => `<li><a class="app-card" data-room="${esc(r.id)}" href="${toHash({ name: 'workspace', project: project.id, room: r.id })}"><strong>${esc(r.name)}</strong></a></li>`);
    return `<h1 id="screen-heading" tabindex="-1">${esc(project.name)}</h1><ul class="app-cards" id="room-list">${cards.join('')}</ul>`;
  }
  if (route.name === 'workspace') {
    const config = ctx.config || CONFIG;
    const state = ctx.state || createState(config);
    const project = projectById(route.project);
    const room = roomById(route.room);
    const sampleNote = isSampleId(project.id) ? '<p id="sample-note" class="sample-label">Sample project</p>' : '';
    return `<h1 id="screen-heading" tabindex="-1">${esc(project.name)}: ${esc(room.name)}</h1>${sampleNote}${workspaceHtml(state, config, { project, room: route.room })}`;
  }
  const title = route.what === 'project' ? 'Project not found' : 'Page not found';
  return `<h1 id="screen-heading" tabindex="-1">${title}</h1><a class="app-button" href="#/home">Go to Home</a>`;
}

// C2 Projects page, M2 sections. "Your projects" holds the stored projects (each with a link and Delete that asks "Delete? Yes / No" in place) and the Create button.
// "Sample projects" holds the two fixed samples: a "Sample" label, Open, and "Make my own copy". A sample has no Delete and is never in the store.
// ctx.confirmDelete is the id waiting for an answer. ctx.form is { name, rooms, errors } for the create form, shown when the route is #/projects?new.
function projectsHtml(route, ctx) {
  const saved = storedProjects();
  const items = saved.map((p) => {
    const link = `<a class="app-card" data-project="${esc(p.id)}" href="${esc(toHash({ name: 'project', project: p.id }))}"><strong>${esc(p.name)}</strong><span>${esc(p.rooms.map((r) => roomById(r).name).join(', '))}</span></a>`;
    const ask = ctx.confirmDelete === p.id
      ? `<span class="delete-confirm" role="group" aria-label="Delete ${esc(p.name)}?">Delete? <button type="button" data-act="delete-yes" data-id="${esc(p.id)}">Yes</button> <button type="button" data-act="delete-no" data-id="${esc(p.id)}">No</button></span>`
      : `<button type="button" data-act="delete" data-id="${esc(p.id)}" aria-label="Delete ${esc(p.name)}">Delete</button>`;
    return `<li>${link}${ask}</li>`;
  });
  const listHtml = saved.length ? `<ul class="app-cards" id="project-list">${items.join('')}</ul>` : '<p id="no-projects">No projects yet.</p>';
  const create = `<p><a class="app-button" id="create-project" href="${toHash({ name: 'projects', create: true })}">Create</a></p>`;
  const mine = `<section id="your-projects" aria-label="Your projects"><h2>Your projects</h2>${listHtml}${create}${route.create ? createFormHtml(ctx.form) : ''}</section>`;
  const samples = PROJECTS.map((p) => `<li data-sample="${esc(p.id)}"><div class="sample-card"><strong>${esc(p.name)}</strong><span>${esc(p.style)}</span> <span class="sample-label">Sample</span></div>`
    + `<a class="app-button" data-act="open-sample" href="${esc(toHash({ name: 'project', project: p.id }))}" aria-label="Open ${esc(p.name)}">Open</a> `
    + `<button type="button" data-act="copy-sample" data-id="${esc(p.id)}" aria-label="Make my own copy of ${esc(p.name)}">Make my own copy</button></li>`).join('');
  const sampleSection = `<section id="sample-projects" aria-label="Sample projects"><h2>Sample projects</h2><ul class="app-cards" id="sample-list">${samples}</ul></section>`;
  return `<h1 id="screen-heading" tabindex="-1">Projects</h1>${mine}${sampleSection}`;
}

function createFormHtml(form) {
  const f = form || {};
  const errors = f.errors || {};
  const picked = Array.isArray(f.rooms) ? f.rooms : [];
  const nameError = errors.name ? `<p class="form-error" id="name-error" role="alert">${esc(errors.name)}</p>` : '<p class="form-error" id="name-error" role="alert"></p>';
  const roomsError = errors.rooms ? `<p class="form-error" id="rooms-error" role="alert">${esc(errors.rooms)}</p>` : '<p class="form-error" id="rooms-error" role="alert"></p>';
  const boxes = ROOMS.map((r) => `<label><input type="checkbox" name="rooms" value="${esc(r.id)}"${picked.includes(r.id) ? ' checked' : ''}> ${esc(r.name)}</label>`).join(' ');
  return `<form id="create-form" novalidate aria-label="Create a project"><p><label for="project-name">Project name</label> `
    + `<input type="text" id="project-name" name="name" autocomplete="off" value="${esc(f.name || '')}" aria-describedby="name-error"${errors.name ? ' aria-invalid="true"' : ''}></p>${nameError}`
    + `<fieldset><legend>Rooms</legend>${boxes}</fieldset>${roomsError}`
    + `<p><button type="submit" class="app-button" id="create-submit">Create project</button> <a id="create-cancel" href="#/projects">Cancel</a></p></form>`;
}

const placeholder = `<p>${esc(PLACEHOLDER_TEXT)}</p>`;

function ribbonBody(state, config) {
  const tabs = config.ribbon.map((t) => `<button type="button" class="ribbon-tab" data-action="select-tab" data-id="${esc(t.id)}" aria-pressed="${t.id === state.activeTab}">${esc(t.label)}</button>`);
  const open = config.ribbon.find((t) => t.id === state.activeTab);
  const items = open ? open.items.map((i) => `<li class="ribbon-item">${esc(i.label)}</li>`).join('') : '';
  return `<div class="ribbon-tabs" role="group" aria-label="Ribbon tabs">${tabs.join('')}</div><ul class="ribbon-items">${items}</ul>`;
}

function stepsBody(state, config) {
  const steps = config.steps.map((s) => (s.id === state.currentStep
    ? `<li><button type="button" class="step current" data-action="select-step" data-id="${esc(s.id)}" aria-current="step">${esc(s.label)}</button></li>`
    : `<li><button type="button" class="step" data-action="select-step" data-id="${esc(s.id)}">${esc(s.label)}</button></li>`));
  return `<ol class="steps">${steps.join('')}</ol>`;
}

function chatBody(chat) {
  const items = chat.messages.map((m) => (m.who === 'you'
    ? `<li class="msg msg-you"><span class="who">You</span> ${esc(m.text)}</li>`
    : `<li class="msg msg-chat"><span class="who">Chat</span> ${esc(m.text)}<p class="why" hidden></p></li>`));
  const note = chat.micNote ? esc(chat.micNote) : '';
  return `<p class="chat-label">Chat / Ask. ${esc(ANSWER_LATER)}.</p><ul class="chat-list" id="chat-list" aria-live="polite">${items.join('')}</ul>`
    + `<p class="chat-mic-note" id="chat-mic-note" role="status">${note}</p>`
    + `<form class="chat-form" id="chat-form" novalidate><input type="text" id="chat-input" name="message" maxlength="500" autocomplete="off" aria-label="Type a message" value="${esc(chat.draft)}">`
    + '<button type="submit" class="chat-send">Send</button><button type="button" class="chat-mic" data-action="mic" aria-label="Speak a message">Mic</button></form>';
}

// C1: one empty frame per step, built from the step list. Only the current step's frame is shown; the others carry the hidden attribute.
// M2: the Plan step holds the three regions when the room is known. Build and Materials stay empty frames.
function stepFrames(state, config, plan) {
  return config.steps.map((s) => {
    const inner = s.id === 'plan' && plan ? planHtml(state, plan) : `<p class="step-note">${esc(stepNote(s.label))}</p>`;
    return `<div class="step-frame" data-step="${esc(s.id)}"${s.id === state.currentStep ? '' : ' hidden'}><h3>${esc(s.label)}</h3>${inner}</div>`;
  }).join('');
}

// M2 Plan frame: a room switch (the project's own rooms), then stickers | plan2d | properties side by side.
function planHtml(state, plan) {
  const { project, room } = plan;
  const sample = isSampleId(project.id);
  const size = getRoomSize(project.id, room);
  const form = state.sizeForm && state.sizeForm.room === room ? state.sizeForm : null;
  const errors = form ? form.errors : {};
  const status = sample ? 'Sample size (fixed)' : (size ? 'Size saved' : 'Waiting for size');
  const switchItems = ROOMS.filter((r) => project.rooms.includes(r.id)).map((r) => `<li><a data-room-switch="${esc(r.id)}" href="${esc(toHash({ name: 'workspace', project: project.id, room: r.id }))}"${r.id === room ? ' aria-current="page"' : ''}>${esc(r.name)}</a></li>`).join('');
  const roomSwitch = `<nav class="room-switch" id="room-switch" aria-label="Rooms"><ul>${switchItems}</ul></nav>`;
  const panel = (id, region, title, body) => {
    const open = state.panels[id];
    return `<section data-region="${region}" aria-label="${esc(title)}"><h4>${esc(title)}</h4>`
      + `<button type="button" data-action="toggle-panel" data-id="${id}" aria-expanded="${open}" aria-controls="${region}-body">${open ? 'Collapse' : 'Expand'}</button>`
      + `<div id="${region}-body"${open ? '' : ' hidden'}>${body}</div></section>`;
  };
  const fields = FIELDS.map((f) => {
    const value = form ? form.values[f.key] : (size ? String(size[f.key]) : '');
    const err = errors[f.key] ? `<p class="form-error" id="err-${f.key}" role="alert">${esc(errors[f.key])}</p>` : `<p class="form-error" id="err-${f.key}" role="alert"></p>`;
    return `<p><label for="size-${f.key}">${esc(f.label)}</label> <input type="text" inputmode="decimal" id="size-${f.key}" name="${f.key}" autocomplete="off" value="${esc(value)}" aria-describedby="err-${f.key}"${errors[f.key] ? ' aria-invalid="true"' : ''}${sample ? ' disabled' : ''}></p>${err}`;
  }).join('');
  const formError = errors.project ? `<p class="form-error" id="err-form" role="alert">${esc(errors.project)}</p>` : '';
  const sampleText = sample ? '<p id="sample-size-note">Sample sizes are fixed. Make your own copy to edit.</p>' : '';
  const props = `<form id="room-form" novalidate aria-label="Room size">${fields}${formError}<p><button type="submit" id="size-save"${sample ? ' disabled' : ''}>Save size</button></p></form>${sampleText}<p id="size-status" role="status">${esc(status)}</p>`;
  let area = '<p id="plan-waiting">Waiting for size</p>';
  if (size) {
    const k = 40;
    const r2 = (n) => Math.round(n * 100) / 100;
    const W = r2(size.w * k); const L = r2(size.l * k);
    area = `<svg id="plan-svg" viewBox="0 0 ${W + 20} ${L + 50}" width="100%" role="img" aria-label="Room plan ${esc(sizeLabel(size))}">`
      + `<rect id="plan-rect" x="10" y="10" width="${W}" height="${L}" fill="none" stroke="currentColor" stroke-width="2"/>`
      + `<text id="plan-label" x="${r2((W + 20) / 2)}" y="${r2(L + 35)}" text-anchor="middle" fill="currentColor">${esc(sizeLabel(size))}</text></svg>`;
  }
  return `${roomSwitch}<div class="plan-regions" id="plan-regions">`
    + panel('left', 'stickers', 'Stickers', '<div id="stickers-empty" data-placeholder="empty"></div>')
    + `<section data-region="plan2d" aria-label="2D plan"><div id="plan2d-body">${area}</div></section>`
    + panel('right', 'properties', 'Room properties', props)
    + '</div>';
}

function viewBody(state, config, plan) {
  const frames = stepFrames(state, config, plan);
  return state.expanded
    ? `${placeholder}${frames}<button type="button" class="view-close" data-action="collapse" aria-label="Close the expanded view">X</button>`
    : `${placeholder}${frames}<button type="button" class="view-expand" data-action="expand">Expand</button>`;
}

// The six boxes keep their labels. Ribbon, Steps bar and Chat are real; the other three say "Placeholder — built later".
// plan (optional) is { project, room }: with it the Plan step shows the room switch and the three regions.
export function workspaceHtml(state, config, plan) {
  const lock = state.expanded ? ' inert' : '';
  const box = (id, label, body, extra = '') => `<section class="ws-box ws-${esc(id)}" data-box="${esc(id)}" aria-label="${esc(label)}"${extra}><h2>${esc(label)}</h2>${body}</section>`;
  const boxes = WORKSPACE_BOXES.map((b) => {
    if (b.id === 'ribbon') return box(b.id, b.label, ribbonBody(state, config), state.ribbonShown ? lock : ' hidden');
    if (b.id === 'steps') return box(b.id, b.label, stepsBody(state, config), lock);
    if (b.id === 'view') return box(b.id, b.label, viewBody(state, config, plan), state.expanded ? ' data-expanded="true"' : '');
    if (b.id === 'chat') return box(b.id, b.label, chatBody(state.chat), ` id="chat-dock" data-dock="${state.chatOpen ? 'open' : 'closed'}"`);
    return box(b.id, b.label, placeholder, lock);
  });
  const toggle = `<button type="button" class="ribbon-toggle" data-action="toggle-ribbon" aria-expanded="${state.ribbonShown}">${state.ribbonShown ? 'Hide ribbon' : 'Show ribbon'}</button>`;
  const dock = `<button type="button" class="chat-dock-toggle" data-action="toggle-chat" aria-expanded="${state.chatOpen}" aria-controls="chat-dock">${state.chatOpen ? 'Close chat' : 'Chat'}</button>`;
  return `<div class="workspace-wrap" id="workspace-wrap" data-expanded="${state.expanded}" data-chat="${state.chatOpen ? 'open' : 'closed'}"><div class="ws-tools"${lock}>${toggle}</div><div class="workspace-grid" id="workspace-grid" data-ribbon="${state.ribbonShown ? 'shown' : 'hidden'}">${boxes.join('')}</div>${dock}</div>`;
}
