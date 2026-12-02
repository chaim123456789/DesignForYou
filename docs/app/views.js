// B1 screens as HTML text. Every value comes from the fixed lists in data.js and is escaped anyway.
import { PROJECTS, ROOMS, WORKSPACE_BOXES, PLACEHOLDER_TEXT } from './data.js?v=B3';
import { breadcrumb, projectById, roomById, toHash } from './routes.js?v=B3';
import { ANSWER_LATER } from './chat.js?v=B3';
import { CONFIG } from './config.js?v=B3';
import { createState } from './workspace-state.js?v=B3';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function breadcrumbHtml(route) {
  const items = breadcrumb(route).map((c) => (c.current
    ? `<li aria-current="page">${esc(c.label)}</li>`
    : `<li><a href="${esc(c.hash)}">${esc(c.label)}</a></li>`));
  return `<ol>${items.join('')}</ol>`;
}

// For the workspace, ctx is { state, config }. Without it the workspace is drawn in its starting state.
export function screenHtml(route, ctx = {}) {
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
    const config = ctx.config || CONFIG;
    const state = ctx.state || createState(config);
    const project = projectById(route.project);
    const room = roomById(route.room);
    return `<h1 id="screen-heading" tabindex="-1">${esc(project.name)}: ${esc(room.name)}</h1>${workspaceHtml(state, config)}`;
  }
  return `<h1 id="screen-heading" tabindex="-1">Page not found</h1><a class="app-button" href="#/home">Go to Home</a>`;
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

function viewBody(state) {
  return state.expanded
    ? `${placeholder}<button type="button" class="view-close" data-action="collapse" aria-label="Close the expanded view">X</button>`
    : `${placeholder}<button type="button" class="view-expand" data-action="expand">Expand</button>`;
}

// The six boxes keep their labels. Ribbon, Steps bar and Chat are real; the other three say "Placeholder — built later".
export function workspaceHtml(state, config) {
  const lock = state.expanded ? ' inert' : '';
  const box = (id, label, body, extra = '') => `<section class="ws-box ws-${esc(id)}" data-box="${esc(id)}" aria-label="${esc(label)}"${extra}><h2>${esc(label)}</h2>${body}</section>`;
  const boxes = WORKSPACE_BOXES.map((b) => {
    if (b.id === 'ribbon') return box(b.id, b.label, ribbonBody(state, config), state.ribbonShown ? lock : ' hidden');
    if (b.id === 'steps') return box(b.id, b.label, stepsBody(state, config), lock);
    if (b.id === 'view') return box(b.id, b.label, viewBody(state), state.expanded ? ' data-expanded="true"' : '');
    if (b.id === 'chat') return box(b.id, b.label, chatBody(state.chat), '');
    return box(b.id, b.label, placeholder, lock);
  });
  const toggle = `<button type="button" class="ribbon-toggle" data-action="toggle-ribbon" aria-expanded="${state.ribbonShown}">${state.ribbonShown ? 'Hide ribbon' : 'Show ribbon'}</button>`;
  return `<div class="workspace-wrap" id="workspace-wrap" data-expanded="${state.expanded}"><div class="ws-tools"${lock}>${toggle}</div><div class="workspace-grid" id="workspace-grid" data-ribbon="${state.ribbonShown ? 'shown' : 'hidden'}">${boxes.join('')}</div></div>`;
}
