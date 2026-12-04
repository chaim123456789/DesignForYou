// B1 screens as HTML text. Every value comes from the fixed lists in data.js and is escaped anyway.
import { PROJECTS, ROOMS, WORKSPACE_BOXES, PLACEHOLDER_TEXT, SAMPLE, NAV, CARD_TEXT, PROFILE_STYLES, stepNote, isSampleId } from './data.js?v=C20';
import { breadcrumb, projectById, roomById, toHash } from './routes.js?v=C20';
import { LIVE_AI_BANNER, MIC_LABEL } from './chat.js?v=C20';
import { CONFIG, BUILD_VIEW, TOUR, AGENT_BADGES, INSPIRATION, READY_PROMPTS, RATINGS } from './config.js?v=C20';
import { createState, MATERIALS_TABS, getSampleLook } from './workspace-state.js?v=C20';
import { list as storedProjects, getInspiration } from './project-store.js?v=C20';
import { getRoomSize, getScene, canUndo, canRedo } from './workspace-scene.js?v=C20';
import { SAMPLE_LABEL } from './sample-session.js?v=C20';
import { stickersFor, stickerById, footprint } from './scene.js?v=C20';
import { build3d, faceShading, wallShading } from './iso.js?v=C20';
import { build3dFree, tourBox } from './iso-free.js?v=C20';
import { categoryOf } from './look.js?v=C20';
import { outline2d } from './shapes.js?v=C20';
import { wallLabel } from './walls.js?v=C20';
import { materialById, materialsOfKind, planPaint, build3dPaint, lookTint, tintInk, tintShade } from './finishes.js?v=C20';
import { LOOKS, lookOf, viewScene } from './looks.js?v=C20';
import { listTemplates } from './template-store.js?v=C20';
import { getProfile, NAME_MAX } from './profile-store.js?v=C20';
import { FIELDS, sizeLabel } from './room-size.js?v=C20';
import { roomTotal, whyText, shareText, badgeLine, money, TOTAL_NOTE, BADGE_PANEL_LABEL } from './outcome.js?v=C20';

// M13: the scene as drawn. A sample takes its in-memory viewing look (never stored); an own project already has its look in its finishes.
export const shownScene = (projectId, room) => {
  const scene = getScene(projectId, room);
  return scene && isSampleId(projectId) ? viewScene(scene, getSampleLook(projectId, room)) : scene;
};
// The look now shown for a room: the id of Warm, Dark or Bright, or null when the finishes are not one of the looks.
export const currentLookId = (projectId, room) => lookOf(shownScene(projectId, room));

// M13: the look tint of a scene with the text colour and the floor shade that go with it, or all null when the scene has no look.
const tintOf = (scene) => { const tint = lookTint(scene); return tint ? { tint, ink: tintInk(tint), shade: tintShade(tint) } : { tint: null, ink: null, shade: null }; };

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// M10: the small "Home" label is gone: on Home itself the breadcrumb is empty (every other screen keeps its trail, starting with a Home link).
export function breadcrumbHtml(route) {
  if (route.name === 'home') return '';
  const items = breadcrumb(route).map((c) => (c.current
    ? `<li aria-current="page">${esc(c.label)}</li>`
    : `<li><a href="${esc(c.hash)}">${esc(c.label)}</a></li>`));
  return `<ol>${items.join('')}</ol>`;
}

// C2 Home: top nav, two cards, the sample entry. The saved projects come from the store; a test may pass its own list of { id, name } as savedProjects.
// Empty means the first-time state ("Create your first project"); one or more means the returning state ("Create a project" and the "Your projects" list).
function homeHtml(savedProjects, notice) {
  const given = Array.isArray(savedProjects) ? savedProjects : (savedProjects === undefined ? storedProjects() : []);
  const saved = given.filter((p) => p && typeof p.id === 'string' && typeof p.name === 'string');
  const nav = NAV.map((n) => `<li><a href="${esc(toHash({ name: n.id }))}">${esc(n.label)}</a></li>`).join('');
  const profile = getProfile();
  const named = profile && profile.name ? profile.name : '';
  const profileTitle = named ? CARD_TEXT.profileEdit : CARD_TEXT.profile;
  const welcome = named ? `<p id="welcome">Welcome, ${esc(named)}</p>` : '';
  const note = notice ? `<p id="home-notice" role="status">${esc(notice)}</p>` : '';
  const createTitle = saved.length ? CARD_TEXT.create : CARD_TEXT.createFirst;
  const cards = `<ul class="app-cards home-cards" id="home-cards">`
    + `<li><a class="app-card" id="card-profile" href="${toHash({ name: 'profile' })}"><strong>${esc(profileTitle)}</strong></a></li>`
    + `<li><a class="app-card" id="card-create" href="${toHash({ name: 'projects', create: true })}"><strong>${esc(createTitle)}</strong></a></li></ul>`;
  const list = saved.length
    ? `<section id="your-projects" aria-label="${esc(CARD_TEXT.yourProjects)}"><h2>${esc(CARD_TEXT.yourProjects)}</h2><ul class="app-cards">${saved.map((p) => `<li><a class="app-card" href="${esc(toHash({ name: 'project', project: p.id }))}"><strong>${esc(p.name)}</strong></a></li>`).join('')}</ul></section>`
    : '';
  const sample = `<a class="app-button" id="open-sample" href="${toHash({ name: 'workspace', project: SAMPLE.id, room: SAMPLE.room })}">${esc(SAMPLE.label)}</a>`;
  return `<nav id="top-nav" aria-label="Main"><ul class="top-nav">${nav}</ul></nav><h1 id="screen-heading" tabindex="-1">DesignForYou</h1>\n<p class="lead">Picture the room. We build it.</p>${note}${welcome}${cards}${list}<p>${sample}</p>`;
}

// For the workspace, ctx is { state, config }. Without it the workspace is drawn in its starting state.
export function screenHtml(route, ctx = {}) {
  if (route.name === 'home') return homeHtml(ctx.savedProjects, ctx.notice);
  if (route.name === 'profile') return profileHtml(ctx);
  if (route.name === 'settings') return settingsHtml(ctx);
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

// M5 Profile page: Display name (optional, max 40, trimmed) and Preferred style (radio). ctx.profileForm is { name, style, errors } after a failed save; ctx.profileSaved shows "Profile saved".
function profileHtml(ctx) {
  const saved = getProfile();
  const f = ctx.profileForm || {};
  const errors = f.errors || {};
  const name = f.name !== undefined ? f.name : (saved ? saved.name : '');
  const style = f.style !== undefined ? f.style : (saved ? saved.style : 'not-sure');
  const radios = PROFILE_STYLES.map((o) => `<label><input type="radio" name="style" value="${esc(o.id)}"${o.id === style ? ' checked' : ''}> ${esc(o.label)}</label>`).join(' ');
  const nameError = `<p class="form-error" id="profile-name-error" role="alert">${errors.name ? esc(errors.name) : ''}</p>`;
  const styleError = `<p class="form-error" id="profile-style-error" role="alert">${errors.style ? esc(errors.style) : ''}</p>`;
  const status = `<p id="profile-status" role="status">${ctx.profileSaved ? 'Profile saved' : ''}</p>`;
  return `<h1 id="screen-heading" tabindex="-1">Profile</h1><form id="profile-form" novalidate aria-label="Profile">`
    + `<p><label for="profile-name">Display name (optional, up to ${NAME_MAX} characters)</label> <input type="text" id="profile-name" name="name" autocomplete="off" value="${esc(name)}" aria-describedby="profile-name-error"${errors.name ? ' aria-invalid="true"' : ''}></p>${nameError}`
    + `<fieldset><legend>Preferred style</legend>${radios}</fieldset>${styleError}`
    + `<p><button type="submit" class="app-button" id="profile-save">Save</button></p></form>${status}`;
}

// M5 Settings page: the Live AI line and "Reset demo data" with an in-place "Delete everything? Yes / No" question (ctx.confirmReset).
function settingsHtml(ctx) {
  const ask = ctx.confirmReset
    ? '<span class="delete-confirm" id="reset-confirm" role="group" aria-label="Reset demo data">Delete everything? <button type="button" data-act="reset-yes">Yes</button> <button type="button" data-act="reset-no">No</button></span>'
    : '<button type="button" id="reset-demo" data-act="reset-demo">Reset demo data</button>';
  return `<h1 id="screen-heading" tabindex="-1">Settings</h1><p id="live-ai-line">Live AI: OFF in this demo. Replies use built-in local skills.</p><p>${ask}</p>`;
}

// C2 Projects page, M2 sections. "Your projects" holds the stored projects (each with a link and Delete that asks "Delete? Yes / No" in place) and the Create button.
// "Sample projects" holds the two fixed samples: a "Sample" label, Open, and "Make my own copy". A sample has no Delete and is never in the store.
// ctx.confirmDelete is the id waiting for an answer. ctx.form is { name, rooms, errors } for the create form, shown when the route is #/projects?new.
function projectsHtml(route, ctx) {
  const saved = storedProjects();
  const profile = getProfile();
  const suggested = profile ? (PROFILE_STYLES.find((o) => o.id === profile.style) || {}).suggests || null : null;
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
  const samples = PROJECTS.map((p) => `<li data-sample="${esc(p.id)}"><div class="sample-card"><strong>${esc(p.name)}</strong><span>${esc(p.style)}</span> <span class="sample-label">Sample</span>${p.id === suggested ? ' <span class="suggested-label">Suggested for your style</span>' : ''}</div>`
    + `<a class="app-button" data-act="open-sample" href="${esc(toHash({ name: 'project', project: p.id }))}" aria-label="Open ${esc(p.name)}">Open</a> `
    + `<button type="button" data-act="copy-sample" data-id="${esc(p.id)}" aria-label="Make my own copy of ${esc(p.name)}">Make my own copy</button></li>`).join('');
  const sampleSection = `<section id="sample-projects" aria-label="Sample projects"><h2>Sample projects</h2><ul class="app-cards" id="sample-list">${samples}</ul></section>`;
  const tpls = listTemplates();
  const tplItems = tpls.map((t) => {
    const ask = ctx.confirmTemplate === t.id
      ? `<span class="delete-confirm" role="group" aria-label="Delete ${esc(t.name)}?">Delete? <button type="button" data-act="tpl-delete-yes" data-id="${esc(t.id)}">Yes</button> <button type="button" data-act="tpl-delete-no" data-id="${esc(t.id)}">No</button></span>`
      : `<button type="button" data-act="tpl-delete" data-id="${esc(t.id)}" aria-label="Delete template ${esc(t.name)}">Delete</button>`;
    return `<li data-template="${esc(t.id)}"><strong>${esc(t.name)}</strong> <span>${esc((roomById(t.room) || { name: t.room }).name)}, ${esc(sizeLabel(t.size))}</span> ${ask}</li>`;
  });
  const tplBody = tpls.length ? `<ul id="template-list">${tplItems.join('')}</ul>` : '<p id="no-templates">No templates yet.</p>';
  const tplSection = `<section id="my-templates" aria-label="My templates"><h2>My templates</h2>${tplBody}</section>`;
  return `<h1 id="screen-heading" tabindex="-1">Projects</h1>${mine}${sampleSection}${tplSection}`;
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
    + `<p><label for="start-from">Start from</label> <select id="start-from" name="start"><option value=""${f.start ? '' : ' selected'}>Blank</option>${listTemplates().map((t) => `<option value="${esc(t.id)}"${f.start === t.id ? ' selected' : ''}>${esc(t.name)} (${esc((roomById(t.room) || { name: t.room }).name)})</option>`).join('')}</select></p>`
    + `<p class="form-error" id="start-error" role="alert">${errors.start ? esc(errors.start) : ''}</p>`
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
  return `<h3 id="chat-header">Assistant</h3><p class="chat-label" id="chat-banner" role="note">${esc(LIVE_AI_BANNER)}</p><ul class="chat-list" id="chat-list" aria-live="polite">${items.join('')}</ul>`
    + `<p class="chat-mic-note" id="chat-mic-note" role="status">${note}</p>`
    + `<form class="chat-form" id="chat-form" novalidate><input type="text" id="chat-input" name="message" maxlength="500" autocomplete="off" aria-label="Type a message" value="${esc(chat.draft)}">`
    + `<button type="submit" class="chat-send">Send</button><button type="button" class="chat-mic" data-action="mic" aria-label="${esc(MIC_LABEL)}">Mic</button>`
    + `<button type="button" class="chat-clear" data-action="clear-chat"${chat.messages.length ? '' : ' disabled'}>Clear chat</button></form>`;
}

// M7: the eight agent badge slots, a strip under the top bar. M14: a click shows one line worked out from the real scene (no agent logic, no live AI).
function badgesHtml(state, plan) {
  const items = AGENT_BADGES.map((b) => `<li><button type="button" class="agent-badge" data-action="badge" data-id="${esc(b.id)}" data-state="${esc(b.state)}"${state.badgeId === b.id ? ' aria-pressed="true"' : ''}>${esc(b.label)}</button></li>`).join('');
  const line = state.badgeId && plan ? badgeLine(state.badgeId, projectForOutcome(plan), plan.room, shownScene(plan.project.id, plan.room)) : '';
  const inner = line ? `<span class="badge-panel-label">${esc(BADGE_PANEL_LABEL)}</span> <span class="badge-line">${esc(line)}</span>` : '';
  return `<ul class="agent-badges" id="agent-badges" aria-label="Agent badges">${items}</ul><p id="badge-note" class="badge-panel" role="status">${inner}</p>`;
}

// M14: the project with the saved size of this room, for the pure outcome functions.
function projectForOutcome(plan) {
  const size = getRoomSize(plan.project.id, plan.room);
  return { ...plan.project, roomSizes: size ? { [plan.room]: size } : {} };
}

// M14: under the room on Plan, Build and Materials: why it works, the total, and Share. Nothing is drawn while the room has no size.
function outcomeHtml(state, plan, step) {
  const { project, room } = plan;
  if (!getRoomSize(project.id, room)) return '';
  const scene = shownScene(project.id, room);
  const p = projectForOutcome(plan);
  const manual = state.shareManual && state.currentStep === step ? `<textarea readonly class="share-manual" rows="6" aria-label="Summary text, selected for copying">${esc(shareText(p, room, scene))}</textarea>` : '';
  return `<section class="outcome" data-outcome="${esc(step)}" aria-label="Outcome"><p class="outcome-why">Why this works: ${esc(whyText(scene, p))}</p>`
    + `<p class="outcome-total">Total: ${esc(money(roomTotal(scene)))} ${esc(TOTAL_NOTE)}</p>`
    + `<p class="outcome-share"><button type="button" class="app-button" data-action="share" data-step="${esc(step)}">Share</button> <span class="share-note" role="status">${state.currentStep === step ? esc(state.shareNote) : ''}</span></p>${manual}</section>`;
}

// C1: one empty frame per step, built from the step list. Only the current step's frame is shown; the others carry the hidden attribute.

// M3: the room drawn in metres-times-40 drawing units (room corner at 10, 10), the same drawing in Plan and in the Build 2D view.
// interactive: items can be picked up (Plan, not a sample). Otherwise they are plain shapes (samples, Build 2D).
const PLAN_K = 40;
const PLAN_MARGIN = 10;
// M12: the 2D shape of an item inside its footprint (a sofa is a seat, a back and arms; a lamp is a circle). Part D: if it cannot be drawn, nothing is added
// and the labelled rectangle stays as the drawing.
function itemShape(item) {
  try {
    const K = PLAN_K;
    const r = (n) => Math.round(n * K * 100) / 100;
    return `<g class="plan-shape">${outline2d(item).map((p) => {
      if (p.round) return `<ellipse class="plan-part" data-level="${p.level}" cx="${r(p.x + p.w / 2)}" cy="${r(p.y + p.d / 2)}" rx="${r(p.w / 2)}" ry="${r(p.d / 2)}"/>`;
      const rx = p.rounded ? ` rx="${r(Math.min(p.w, p.d) * 0.2)}"` : '';
      return `<rect class="plan-part" data-level="${p.level}" x="${r(p.x)}" y="${r(p.y)}" width="${r(p.w)}" height="${r(p.d)}"${rx}/>`;
    }).join('')}</g>`;
  } catch {
    return '';
  }
}

function planSvg(size, scene, { interactive, selectedId, wallStart = null, gridId = 'plan-grid' }) {
  const paint = { ...planPaint(scene), ...tintOf(scene) };
  const r2 = (n) => Math.round(n * 100) / 100;
  const W = r2(size.w * PLAN_K); const L = r2(size.l * PLAN_K);
  // M8: partition walls are thick lines (0.1 m is 4 drawing units); a wall being built shows its first point.
  const walls = (scene && Array.isArray(scene.walls) ? scene.walls : []).map((w) => `<line class="plan-wall" data-wall-id="${esc(w.id)}" x1="${r2(PLAN_MARGIN + w.x1 * PLAN_K)}" y1="${r2(PLAN_MARGIN + w.y1 * PLAN_K)}" x2="${r2(PLAN_MARGIN + w.x2 * PLAN_K)}" y2="${r2(PLAN_MARGIN + w.y2 * PLAN_K)}" stroke="currentColor" stroke-width="${r2(0.1 * PLAN_K)}"/>`).join('');
  const start = wallStart ? `<circle id="wall-start" cx="${r2(PLAN_MARGIN + wallStart.x * PLAN_K)}" cy="${r2(PLAN_MARGIN + wallStart.y * PLAN_K)}" r="3" fill="currentColor"/>` : '';
  const items = (scene ? scene.items : []).map((item) => {
    const { fw, fd } = footprint(item);
    const label = (stickerById(item.type) || { label: item.type }).label;
    const on = interactive && item.id === selectedId;
    const attrs = interactive ? ` data-item="${esc(item.id)}" tabindex="0" role="button" aria-label="${esc(label)}${on ? ', selected' : ''}"` : '';
    return `<g class="plan-item" data-type="${esc(item.type)}" data-category="${categoryOf(item.type)}"${attrs}${on ? ' data-selected="true"' : ''} transform="translate(${r2(PLAN_MARGIN + item.x * PLAN_K)} ${r2(PLAN_MARGIN + item.y * PLAN_K)}) rotate(${item.rotation})">`
      + `<rect x="${r2(-item.w * PLAN_K / 2)}" y="${r2(-item.d * PLAN_K / 2)}" width="${r2(item.w * PLAN_K)}" height="${r2(item.d * PLAN_K)}" data-fw="${fw}" data-fd="${fd}" fill="none" stroke="currentColor" stroke-width="${on ? 3 : 1.5}"/>`
      + `${itemShape(item)}<text text-anchor="middle" dominant-baseline="middle" font-size="9" fill="currentColor" transform="rotate(${-item.rotation})">${esc(label)}</text></g>`;
  }).join('');
  const bg = paint.tint ? `<rect class="look-bg" x="0" y="0" width="${W + 20}" height="${L + 50}" fill="${esc(paint.tint)}"/>` : '';
  return `<svg id="plan-svg" viewBox="0 0 ${W + 20} ${L + 50}" width="100%"${paint.tint ? ` color="${esc(paint.ink)}" data-look-tint="${esc(paint.tint)}"` : ''} role="${interactive ? 'group' : 'img'}" aria-label="Room plan ${esc(sizeLabel(size))}">`
    + `<defs><pattern id="${gridId}" x="${PLAN_MARGIN}" y="${PLAN_MARGIN}" width="${PLAN_K}" height="${PLAN_K}" patternUnits="userSpaceOnUse"><path class="plan-grid-line" d="M ${PLAN_K} 0 L 0 0 L 0 ${PLAN_K}" fill="none"/></pattern></defs>${bg}`
    + `<rect id="plan-rect" x="10" y="10" width="${W}" height="${L}" fill="${esc(paint.floorFill)}" stroke="${esc(paint.wallStroke)}" stroke-width="${paint.wallWidth}"/>`
    + `<path class="plan-grid" d="M ${PLAN_MARGIN} ${PLAN_MARGIN} h ${W} v ${L} h ${-W} z" fill="url(#${gridId})" pointer-events="none"/>${walls}${items}${start}`
    + `<text id="plan-label" x="${r2((W + 20) / 2)}" y="${r2(L + 35)}" text-anchor="middle" fill="currentColor">${esc(sizeLabel(size))}</text></svg>`;
}

// M3 + M16: the 3D picture as one inline SVG. `view` is null for the normal quarter-turn view, or { angle, tilt, box } while the Walkthrough is on (iso-free.js).
function build3dSvg(state, scene, size, view) {
  const open = state.build3dExpanded;
  const pct = open ? BUILD_VIEW.expanded : BUILD_VIEW.normal;
  const model = view ? build3dFree(scene, size, view, view.box) : build3d(scene, size, state.viewTurn);
  const pts = (list) => list.map((p) => p.join(',')).join(' ');
  const paint = { ...build3dPaint(scene), ...tintOf(scene) };
  const shade = faceShading();
  const wallOpacity = wallShading();
  const shapes = model.items.map((i) => {
    if (i.kind === 'wall') {
      return `<g class="b3-item b3-partition" data-b3-item="${esc(i.id)}" data-depth="${i.depth}"><polygon class="b3-face b3-face-right" points="${pts(i.faces[0])}" fill-opacity="${wallOpacity.right}"/>`
        + `<polygon class="b3-face b3-face-left" points="${pts(i.faces[1])}" fill-opacity="${wallOpacity.left}"/><polygon class="b3-face b3-face-top" points="${pts(i.top)}" fill-opacity="${wallOpacity.top}"/></g>`;
    }
    const label = (stickerById(i.type) || { label: i.type }).label;
    // The soft shadow on the floor, then the box (one group per part, each with its two sides, its top and the dark shade over its sides) and the label.
    // M12: a part group draws the shade right after its own faces, so a part drawn later (in front) covers it correctly.
    const drawn = i.parts.map((part, n) => `<g class="b3-part" data-part="${n}" data-name="${esc(part.name)}"><polygon class="b3-face b3-face-right" points="${pts(part.faces[0])}"/>`
      + `<polygon class="b3-face b3-face-left" points="${pts(part.faces[1])}"/><polygon class="b3-face b3-face-top" points="${pts(part.top)}"/>`
      + `<polygon class="b3-shade b3-shade-right" points="${pts(part.faces[0])}" fill-opacity="${shade.right}"/><polygon class="b3-shade b3-shade-left" points="${pts(part.faces[1])}" fill-opacity="${shade.left}"/></g>`).join('');
    return `<polygon class="b3-shadow" data-for="${esc(i.id)}" points="${pts(i.shadow)}"${view ? '' : ' filter="url(#b3-blur)"'}/>`
      + `<g class="b3-item" data-b3-item="${esc(i.id)}" data-depth="${i.depth}" data-category="${categoryOf(i.type)}">${drawn}`
      + `<text x="${i.labelAt[0]}" y="${i.labelAt[1]}" text-anchor="middle" font-size="8" fill="currentColor">${esc(label)}</text></g>`;
  }).join('');
  const motion = state.build3dMotion ? ` class="motion-from-${state.build3dMotion}"` : '';
  const [vx, vy, vw, vh] = model.viewBox.split(' ');
  const bg = paint.tint ? `<rect class="look-bg" x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="${esc(paint.tint)}"/>` : '';
  return `<svg id="build-3d-svg"${motion}${paint.tint ? ` color="${esc(paint.ink)}" data-look-tint="${esc(paint.tint)}"` : ''} viewBox="${model.viewBox}" width="${pct}%" data-turn="${state.viewTurn}"${view ? ' data-tour="on"' : ''} role="img" aria-label="${view ? '3D walkthrough of the room' : `3D view of the room, turned ${state.viewTurn * 90} degrees`}">`
    + '<defs><filter id="b3-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2"/></filter></defs>'
    + bg
    + `<polygon id="b3-floor" points="${pts(model.floor)}" fill="${esc(paint.floorFill)}" stroke="currentColor"/>`
    + (paint.shade ? `<polygon class="b3-look-floor" points="${pts(model.floor)}" fill="${esc(paint.shade)}" fill-opacity="0.25" pointer-events="none"/>` : '')
    + model.walls.map((w, n) => `<polygon class="b3-wall" data-wall="${n}" points="${pts(w)}" fill="${esc(paint.wallFill)}" fill-opacity="${paint.wallOpacity}" stroke="${esc(paint.wallStroke)}"/>`).join('')
    + `${shapes}</svg>`;
}

// M16: the camera of the Walkthrough, or null for the normal quarter-turn view. state.tour is { mode: 'play', angle, tilt } (a moving tour) or
// { mode: 'still', index } (one of the four fixed views, for reduced motion). Angles are added to the quarter turn the viewer already has. The picture frame is fixed
// for the whole tour so the room does not change size.
let boxMemo = { key: '', box: null };
function tourBoxFor(scene, size) {
  const tall = Math.max(size.h, ...(scene && Array.isArray(scene.items) ? scene.items.map((i) => i.h || 0) : [0]));
  const key = `${size.w}|${size.l}|${size.h}|${tall}`;
  if (boxMemo.key !== key) boxMemo = { key, box: tourBox(scene, size, TOUR.tilt.min, TOUR.tilt.max) };
  return boxMemo.box;
}
export function tourView(state, scene, size) {
  const t = state.tour;
  if (!t || !size) return null;
  const still = t.mode === 'still' ? TOUR.stillViews[t.index] || TOUR.stillViews[0] : null;
  const angle = state.viewTurn * 90 + (still ? still.angle : t.angle);
  const tilt = still ? still.tilt : t.tilt;
  return { angle, tilt, box: tourBoxFor(scene, size) };
}
// The Walkthrough buttons: "Walkthrough" when off, "Stop" while on, and under reduced motion also "Next view" with which view of four is showing.
function tourButtons(state) {
  const t = state.tour;
  const toggle = `<button type="button" id="tour-toggle" data-action="tour-toggle" aria-pressed="${Boolean(t)}">${t ? 'Stop' : 'Walkthrough'}</button>`;
  if (!t || t.mode !== 'still') return toggle;
  return `${toggle} <button type="button" id="tour-next" data-action="tour-next">Next view</button> <span id="tour-position">View ${t.index + 1} of ${TOUR.stillViews.length}</span>`;
}
// One frame of the tour: the 3D picture alone, for the page to put in place of the old one.
export function tourFrameHtml(state, project, room) {
  const size = getRoomSize(project, room);
  const scene = shownScene(project, room);
  if (!size) throw new Error('no room size');
  return build3dSvg(state, scene, size, tourView(state, scene, size));
}

// M3 Build step: a header (2D | 3D, Back to Plan), then the read-only plan or the 3D view. A room with no size gets a message and Back to Plan only.
function buildHtml(state, plan) {
  const { project, room } = plan;
  const size = getRoomSize(project.id, room);
  const back = '<button type="button" data-action="back-to-plan" id="back-to-plan">Back to Plan</button>';
  const wallLock = !size ? 'Set the room size in Plan first' : null;
  const wallButton = `<button type="button" data-action="build-wall" id="build-wall" aria-pressed="${Boolean(state.wallMode)}"${wallLock ? ' disabled' : ''}>Build wall</button>`;
  if (!size) return `<p id="build-waiting">Set the room size in Plan first</p>${wallButton}${back}`;
  const scene = shownScene(project.id, room);
  const toggle = ['2d', '3d'].map((id) => `<button type="button" data-action="build-view" data-id="${id}" aria-pressed="${state.buildView === id}">${id.toUpperCase()}</button>`).join('');
  const header = `<div class="build-header" id="build-header"><div class="view-toggle" role="group" aria-label="View">${toggle}</div>${wallButton}${back}</div>`;
  const prompt = state.wallMode ? (state.wallStart ? 'Click the end point on the plan. Esc cancels.' : 'Click the start point on the plan. Esc cancels.') : '';
  const message = wallLock ? `<p id="wall-note">${esc(wallLock)}</p>` : '';
  const status = `<p id="wall-message" role="status">${esc(state.wallMessage || prompt)}</p>`;
  const walls = scene && Array.isArray(scene.walls) ? scene.walls : [];
  const wallItems = walls.map((w, n) => `<li data-wall-id="${esc(w.id)}">${esc(wallLabel(w, n))} <button type="button" data-action="delete-wall" data-id="${esc(w.id)}"${wallLock ? ' disabled' : ''}>Delete</button></li>`).join('');
  const list = `<section id="walls" aria-label="Walls"><h4>Walls</h4>${walls.length ? `<ul id="wall-list">${wallItems}</ul>` : '<p id="no-walls">No walls yet.</p>'}</section>`;
  const extras = `${message}${status}${list}`;
  if (state.buildView === '2d') return `${header}${extras}<div id="build-2d" data-wall-mode="${Boolean(state.wallMode)}">${planSvg(size, scene, { interactive: false, selectedId: null, wallStart: state.wallStart, gridId: 'build-grid' })}</div>${outcomeHtml(state, plan, 'build')}`;
  const open = state.build3dExpanded;
  const pct = open ? BUILD_VIEW.expanded : BUILD_VIEW.normal;
  const svg = build3dSvg(state, scene, size, tourView(state, scene, size));
  const tools = '<div class="build-3d-tools"><button type="button" data-action="rotate-view" data-id="left">Rotate left</button> <button type="button" data-action="rotate-view" data-id="right">Rotate right</button> '
    + `<button type="button" data-action="toggle-build-expand" aria-expanded="${open}">${open ? 'Collapse' : 'Expand'}</button> ${tourButtons(state)}</div><p id="tour-message" role="status">${esc(state.tourMessage || '')}</p>`;
  return `${header}${extras}<div id="build-3d" data-size="${open ? 'expanded' : 'normal'}" data-pct="${pct}">${tools}${svg}</div>${outcomeHtml(state, plan, 'build')}`;
}

// M6 top bar, above the step bar: project name, current room, Undo, Redo, Save as Template, Export. Samples show "Sample project", the label "Sample: edits are not saved.", Reset sample and no Rename; Undo and Redo work on the in-memory copy.
function topbarHtml(state, plan) {
  const { project, room } = plan;
  const sample = isSampleId(project.id);
  const roomName = (roomById(room) || { name: room }).name;
  const undo = canUndo(project.id, room);
  const redo = canRedo(project.id, room);
  let name = `<strong id="topbar-name">${esc(project.name)}</strong>`;
  if (sample) name += ' <span id="topbar-sample" class="sample-label">Sample project</span>';
  else if (state.renaming) {
    name = `<form id="rename-form" novalidate aria-label="Rename project"><label for="rename-input">Project name</label> <input type="text" id="rename-input" name="name" autocomplete="off" value="${esc(state.renameDraft)}" aria-describedby="rename-error"${state.renameError ? ' aria-invalid="true"' : ''}> `
      + `<button type="submit" id="rename-save">Save name</button> <button type="button" data-action="cancel-rename" id="rename-cancel">Cancel</button><span class="form-error" id="rename-error" role="alert">${esc(state.renameError)}</span></form>`;
  } else name += ` <button type="button" data-action="open-rename" id="rename-open" data-name="${esc(project.name)}">Rename</button>`;
  const buttons = `<button type="button" data-action="undo" id="undo"${undo ? '' : ' disabled'}>Undo</button> <button type="button" data-action="redo" id="redo"${redo ? '' : ' disabled'}>Redo</button> `
    + '<button type="button" data-action="open-template" id="template-open">Save as Template</button> <button type="button" data-action="export" id="export">Export</button>';
  const own = !sample && !getRoomSize(project.id, room);
  const now = currentLookId(project.id, room);
  const lookButtons = `<button type="button" data-action="makeover" id="makeover"${own ? ' disabled' : ''}>Makeover</button> `
    + LOOKS.map((l) => `<button type="button" class="look-chip" data-action="look" data-id="${esc(l.id)}" aria-label="${esc(l.label)}" aria-pressed="${now === l.id}"${own ? ' disabled' : ''}>${esc(l.label.split(' ')[0])}</button>`).join(' ');
  const tpl = state.templateOpen
    ? `<form id="template-form" novalidate aria-label="Save as Template"><label for="template-name">Template name</label> <input type="text" id="template-name" name="name" autocomplete="off" value="${esc(state.templateDraft)}" aria-describedby="template-error"${state.templateError ? ' aria-invalid="true"' : ''}> `
      + `<button type="submit" id="template-save">Save</button> <button type="button" data-action="cancel-template" id="template-cancel">Cancel</button><span class="form-error" id="template-error" role="alert">${esc(state.templateError)}</span></form>`
    : '';
  const sampleBar = sample ? `<p id="sample-edit-note" class="sample-label">${esc(SAMPLE_LABEL)} <button type="button" data-action="reset-sample" id="reset-sample">Reset sample</button></p>` : '';
  return `<div class="topbar" id="topbar" role="group" aria-label="Project actions"><p id="topbar-title">${name} <span id="topbar-room">${esc(roomName)}</span></p>${sampleBar}<p id="topbar-buttons">${buttons}</p><p id="topbar-looks" role="group" aria-label="Looks">${lookButtons}</p>${tpl}<p id="topbar-status" role="status">${esc(state.topNote)}</p></div>`;
}

// M4 Materials step. Why editing is off for this room, or null when it is allowed: a sample, or a room with no size yet.
export function materialsLock(projectId, room) {
  if (isSampleId(projectId)) return 'Sample project. Make my own copy to edit.';
  if (!getRoomSize(projectId, room)) return 'Set the room size in Plan first';
  return null;
}

// Left: the library with four tabs. Centre: the read-only room preview. Right: Applied finishes. Anything that edits is disabled when materialsLock gives a reason.
function materialsHtml(state, plan) {
  const { project, room } = plan;
  const lock = materialsLock(project.id, room);
  const off = lock ? ' disabled' : '';
  const size = getRoomSize(project.id, room);
  const scene = shownScene(project.id, room);
  const tabs = MATERIALS_TABS.map((t) => `<button type="button" class="materials-tab" data-action="materials-tab" data-id="${esc(t.id)}" aria-pressed="${t.id === state.materialsTab}">${esc(t.label)}</button>`).join('');
  const applied = (scene && scene.finishes) || {};
  let tab = '';
  if (state.materialsTab === 'inspiration') {
    const ratings = project && !isSampleId(project.id) ? getInspiration(project.id) : {};
    tab = `<ul id="inspiration-list">${INSPIRATION.map((c) => `<li data-card="${esc(c.id)}"><strong>${esc(c.label)}</strong> <span>${esc(c.text)}</span> <span class="rate-group" role="group" aria-label="${esc(c.label)}">`
      + RATINGS.map((r) => `<button type="button" data-action="rate" data-card="${esc(c.id)}" data-rating="${esc(r.id)}" aria-pressed="${ratings[c.id] === r.id}"${off}>${esc(r.label)}</button>`).join(' ')
      + '</span></li>').join('')}</ul>`;
  } else if (state.materialsTab === 'furniture') {
    tab = `<ul id="furniture-list">${stickersFor(room).map((st) => `<li data-furniture="${esc(st.id)}">${esc(st.label)} <button type="button" data-action="add-furniture" data-id="${esc(st.id)}" aria-label="Add ${esc(st.label)} to room"${off}>Add to room</button></li>`).join('')}</ul>`;
  } else if (state.materialsTab === 'materials') {
    const group = (kind, title) => `<section data-group="${kind}" aria-label="${title}"><h5>${title}</h5><ul>${materialsOfKind(kind).map((m) => `<li><button type="button" class="swatch" data-action="apply-finish" data-kind="${kind}" data-id="${esc(m.id)}" data-colour="${esc(m.colour)}" aria-pressed="${applied[kind] === m.id}"${off}>`
      + `<svg width="20" height="20" aria-hidden="true"><rect width="20" height="20" fill="${esc(m.colour)}" stroke="currentColor"/></svg> ${esc(m.label)}</button></li>`).join('')}</ul></section>`;
    tab = `${group('floor', 'Floors')}${group('wall', 'Walls')}`;
  } else {
    tab = `<ul id="prompt-list">${READY_PROMPTS.map((p) => {
      const manual = state.manualId === p.id ? `<textarea readonly id="prompt-manual" rows="3" aria-label="Prompt text, selected for copying">${esc(p.text)}</textarea>` : '';
      return `<li data-prompt="${esc(p.id)}"><strong>${esc(p.label)}</strong> <span>${esc(p.text)}</span> <button type="button" data-action="copy-prompt" data-id="${esc(p.id)}">${state.copiedId === p.id ? 'Copied' : 'Copy'}</button> <button type="button" data-action="use-prompt" data-id="${esc(p.id)}">Use in chat</button>${manual}</li>`;
    }).join('')}</ul>`;
  }
  const row = (kind, title) => {
    const m = materialById(applied[kind]);
    return `<li data-applied="${kind}"><span>${title}: <span class="applied-name">${m ? esc(m.label) : 'None'}</span></span> <button type="button" data-action="clear-finish" data-kind="${kind}"${lock || !m ? ' disabled' : ''}>Clear</button></li>`;
  };
  const preview = size ? planSvg(size, scene, { interactive: false, selectedId: null, gridId: 'preview-grid' }).replace(/id="plan-(svg|rect|label)"/g, 'id="preview-$1"') : '<p id="preview-waiting">Waiting for size</p>';
  const note = lock ? `<p id="materials-note" role="status">${esc(lock)}</p>` : '';
  return `${note}<div class="materials-regions" id="materials-regions">`
    + `<section data-region="library" aria-label="Library"><div class="materials-tabs" role="group" aria-label="Library tabs">${tabs}</div><div id="materials-tab-body" data-tab="${esc(state.materialsTab)}">${tab}</div></section>`
    + `<section data-region="preview" aria-label="Room preview"><div id="preview-body">${preview}</div></section>`
    + `<section data-region="applied" aria-label="Applied finishes"><h4>Applied finishes</h4><ul id="applied-list">${row('floor', 'Floor')}${row('wall', 'Walls')}</ul></section></div>${outcomeHtml(state, plan, 'materials')}`;
}

// M2: the Plan step holds the three regions when the room is known. Build and Materials stay empty frames.
function stepFrames(state, config, plan) {
  return config.steps.map((s) => {
    // The Build content is drawn only while Build is the current step; until then (and for Materials) the frame stays the empty placeholder.
    let inner = `<p class="step-note">${esc(stepNote(s.label))}</p>`;
    if (s.id === 'plan' && plan) inner = planHtml(state, plan);
    else if (s.id === 'build' && plan && state.currentStep === 'build') inner = buildHtml(state, plan);
    else if (s.id === 'materials' && plan && state.currentStep === 'materials') inner = materialsHtml(state, plan);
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
  const status = sample ? 'Sample size (not saved)' : (size ? 'Size saved' : 'Waiting for size');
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
    return `<p><label for="size-${f.key}">${esc(f.label)}</label> <input type="text" inputmode="decimal" id="size-${f.key}" name="${f.key}" autocomplete="off" value="${esc(value)}" aria-describedby="err-${f.key}"${errors[f.key] ? ' aria-invalid="true"' : ''}></p>${err}`;
  }).join('');
  const formError = errors.project ? `<p class="form-error" id="err-form" role="alert">${esc(errors.project)}</p>` : '';
  const sampleText = '';
  const props = `<form id="room-form" novalidate aria-label="Room size">${fields}${formError}<p><button type="submit" id="size-save">Save size</button></p></form>${sampleText}<p id="size-status" role="status">${esc(status)}</p>`;
  // M9: the Change plan panel under the room form: new Width, Length, Height, Preview and Apply. Apply needs a valid preview of the same numbers.
  const pc = state.planChange && state.planChange.room === room ? state.planChange : null;
  const changeLock = !size ? 'Set the room size in Plan first' : null;
  const cvalues = pc ? pc.values : (size ? { w: String(size.w), l: String(size.l), h: String(size.h) } : { w: '', l: '', h: '' });
  const cerrors = pc ? pc.errors : {};
  const cfields = FIELDS.map((f) => `<p><label for="plan-${f.key}">New ${esc(f.label)}</label> <input type="text" inputmode="decimal" id="plan-${f.key}" name="${f.key}" autocomplete="off" value="${esc(cvalues[f.key])}" aria-describedby="plan-err-${f.key}"${cerrors[f.key] ? ' aria-invalid="true"' : ''}${changeLock ? ' disabled' : ''}></p><p class="form-error" id="plan-err-${f.key}" role="alert">${cerrors[f.key] ? esc(cerrors[f.key]) : ''}</p>`).join('');
  const preview = pc && pc.preview ? pc.preview : null;
  const canApply = !changeLock && preview && preview.valid;
  const changePanel = `<form id="change-plan-form" novalidate aria-label="Change plan"><h5>Change plan</h5>${changeLock ? `<p id="plan-change-note">${esc(changeLock)}</p>` : ''}${cfields}`
    + `<p><button type="button" data-action="preview-plan" id="plan-preview-btn"${changeLock ? ' disabled' : ''}>Preview</button> <button type="button" data-action="apply-plan" id="plan-apply"${canApply ? '' : ' disabled'}>Apply</button></p>`
    + `<p id="plan-preview" role="status">${preview ? esc(preview.text) : ''}</p></form>`;
  const scene = shownScene(project.id, room);
  const selected = size && state.selectedId && scene ? scene.items.find((i) => i.id === state.selectedId) || null : null;
  const area = size ? planSvg(size, scene, { interactive: true, selectedId: selected ? selected.id : null }) : '<p id="plan-waiting">Waiting for size</p>';
  const controls = selected
    ? `<div id="item-controls"><p id="item-selected">Selected: ${esc((stickerById(selected.type) || { label: selected.type }).label)}</p>`
      + '<button type="button" data-action="rotate-item" id="item-rotate">Rotate 90°</button> <button type="button" data-action="delete-item" id="item-delete">Delete</button></div>'
    : '';
  const stickers = (!size ? '<p id="stickers-note">Set the room size first</p>'
      : `<ul id="sticker-list">${stickersFor(room).map((st) => `<li><button type="button" class="sticker" data-sticker="${esc(st.id)}" data-action="add-sticker" data-id="${esc(st.id)}">${esc(st.label)}</button></li>`).join('')}</ul>`);
  return `${roomSwitch}<div class="plan-regions" id="plan-regions">`
    + panel('left', 'stickers', 'Stickers', `${stickers}<div id="stickers-empty" data-placeholder="empty"></div>`)
    + `<section data-region="plan2d" aria-label="2D plan"><div id="plan2d-body">${area}</div></section>`
    + panel('right', 'properties', 'Room properties', props + changePanel + controls)
    + `</div>${outcomeHtml(state, plan, 'plan')}`;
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
    if (b.id === 'steps') return box(b.id, b.label, `${plan ? `${topbarHtml(state, plan)}${badgesHtml(state, plan)}` : ''}${stepsBody(state, config)}`, lock);
    if (b.id === 'view') return box(b.id, b.label, viewBody(state, config, plan), state.expanded ? ' data-expanded="true"' : '');
    if (b.id === 'chat') return box(b.id, b.label, chatBody(state.chat), ` id="chat-dock" data-dock="${state.chatOpen ? 'open' : 'closed'}"`);
    return box(b.id, b.label, placeholder, lock);
  });
  const toggle = `<button type="button" class="ribbon-toggle" data-action="toggle-ribbon" aria-expanded="${state.ribbonShown}">${state.ribbonShown ? 'Hide ribbon' : 'Show ribbon'}</button>`;
  const dock = `<button type="button" class="chat-dock-toggle" data-action="toggle-chat" aria-expanded="${state.chatOpen}" aria-controls="chat-dock">${state.chatOpen ? 'Close chat' : 'Chat'}</button>`;
  return `<div class="workspace-wrap" id="workspace-wrap" data-expanded="${state.expanded}" data-chat="${state.chatOpen ? 'open' : 'closed'}"><div class="ws-tools"${lock}>${toggle}</div><div class="workspace-grid" id="workspace-grid" data-ribbon="${state.ribbonShown ? 'shown' : 'hidden'}">${boxes.join('')}</div>${dock}</div>`;
}
