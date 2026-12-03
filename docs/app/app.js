// B1 and B2 shell: reads the hash, draws the breadcrumb and the screen, and handles the ribbon, steps and Expand buttons. No outside connections.
import { parseHash, toHash } from './routes.js?v=C4';
import { breadcrumbHtml, screenHtml } from './views.js?v=C4';
import { CONFIG } from './config.js?v=C4';
import { startMic } from './chat.js?v=C4';
import { createState, dispatch, handleKey } from './workspace-state.js?v=C4';
import * as projects from './project-store.js?v=C4';
import { loadTheme } from '../workspace/store.js?v=C4';

// The theme is the one already chosen with the existing switch (dark or light, kept in this browser). No new switch: only the saved choice is applied.
document.documentElement.setAttribute('data-theme', loadTheme());

const crumbs = document.getElementById('breadcrumb');
const screen = document.getElementById('app-screen');
let route = { name: 'home' };
let state = null;
let ui = {};

// The markup comes from views.js: fixed lists and the config files, escaped. The page rules ban innerHTML, so it is parsed and adopted here.
function show(target, markup) {
  const doc = new DOMParser().parseFromString(markup, 'text/html');
  target.replaceChildren(...Array.from(doc.body.childNodes).map((n) => document.importNode(n, true)));
}

function drawWorkspace() {
  const wrap = document.getElementById('workspace-wrap');
  const doc = new DOMParser().parseFromString(screenHtml(route, { state, config: CONFIG }), 'text/html');
  wrap.replaceWith(document.importNode(doc.getElementById('workspace-wrap'), true));
  const list = document.getElementById('chat-list');
  if (list) list.scrollTop = list.scrollHeight;
}

function focusAfter(action, id) {
  const next = { send: '#chat-input', 'mic-text': '#chat-input', 'mic-failed': '#chat-input', 'mic-listening': '#chat-input', expand: '[data-action="collapse"]', collapse: '[data-action="expand"]', 'toggle-ribbon': '[data-action="toggle-ribbon"]', 'toggle-chat': '[data-action="toggle-chat"]' }[action]
    || `[data-action="${action}"][data-id="${id}"]`;
  const el = document.querySelector(next);
  if (el) el.focus({ preventScroll: true });
}

function render() {
  if (!location.hash) { location.replace(toHash({ name: 'home' })); return; }
  route = parseHash(location.hash);
  ui = {};
  state = route.name === 'workspace' ? createState(CONFIG) : null;
  show(crumbs, breadcrumbHtml(route));
  show(screen, screenHtml(route, { state, config: CONFIG, ...ui }));
  screen.classList.remove('fade');
  void screen.offsetWidth;
  screen.classList.add('fade');
  document.title = `${route.name === 'home' ? 'Home' : 'DesignForYou'} - DesignForYou`;
  const heading = document.getElementById('screen-heading');
  if (heading) heading.focus({ preventScroll: true });
}

// C2: redraw the screen after a change in the Projects page (delete question, form errors) without moving the page or replaying the fade.
function redraw(focusSelector) {
  show(screen, screenHtml(route, { state, config: CONFIG, ...ui }));
  const el = focusSelector ? document.querySelector(focusSelector) : null;
  if (el) el.focus({ preventScroll: true });
}

function submitCreate() {
  const name = document.getElementById('project-name').value;
  const rooms = Array.from(document.querySelectorAll('#create-form input[name="rooms"]')).filter((box) => box.checked).map((box) => box.value);
  const made = projects.create({ name, rooms });
  if (made.ok) { location.hash = toHash({ name: 'project', project: made.project.id }); return; }
  ui.form = { name, rooms, errors: made.errors };
  redraw(made.errors.name ? '#project-name' : '#rooms-error');
}

function projectsClick(event) {
  const el = event.target.closest ? event.target.closest('[data-act]') : null;
  if (!el || route.name !== 'projects') return;
  const id = el.dataset.id;
  if (el.dataset.act === 'delete') { ui.confirmDelete = id; redraw(`[data-act="delete-yes"][data-id="${id}"]`); }
  if (el.dataset.act === 'delete-no') { ui.confirmDelete = null; redraw(`[data-act="delete"][data-id="${id}"]`); }
  if (el.dataset.act === 'copy-sample') copySample(id);
  if (el.dataset.act === 'delete-yes') { projects.remove(id); ui.confirmDelete = null; redraw('#screen-heading'); }
}

// M2: "Make my own copy" makes a stored project from a sample and opens it.
function copySample(id) {
  const made = projects.copySample(id);
  if (made.ok) location.hash = toHash({ name: 'project', project: made.project.id });
}

// M2: Save size. Reads the three boxes, saves through the store, and draws the workspace again with the status or the inline errors.
function submitSize() {
  const read = (key) => { const el = document.getElementById(`size-${key}`); return el ? el.value : ''; };
  const values = { w: read('w'), l: read('l'), h: read('h') };
  const made = projects.setRoomSize(route.project, route.room, values);
  state.sizeForm = made.ok ? null : { room: route.room, values, errors: made.errors };
  drawWorkspace();
  const first = ['w', 'l', 'h'].find((k) => !made.ok && made.errors[k]);
  const target = made.ok ? document.getElementById('size-status') : document.getElementById(first ? `size-${first}` : 'size-save');
  if (target) target.focus({ preventScroll: true });
}

function act(action) {
  if (state && dispatch(state, action, CONFIG)) { drawWorkspace(); focusAfter(action.type, action.id); }
}

// Typing is remembered as it happens, so the words survive a redraw (for example when Expand is pressed).
screen.addEventListener('input', (event) => {
  if (state && event.target.id === 'chat-input') state.chat.draft = event.target.value;
  // M2: typed size values are remembered, so they survive a redraw (for example when a side panel is collapsed).
  if (state && route.name === 'workspace' && event.target.closest && event.target.closest('#room-form')) {
    const prior = state.sizeForm && state.sizeForm.room === route.room ? state.sizeForm : { room: route.room, values: { w: '', l: '', h: '' }, errors: {} };
    state.sizeForm = { ...prior, values: { ...prior.values, [event.target.name]: event.target.value } };
  }
});

screen.addEventListener('submit', (event) => {
  event.preventDefault();
  if (route.name === 'projects' && event.target.id === 'create-form') { submitCreate(); return; }
  if (state && route.name === 'workspace' && event.target.id === 'room-form') { submitSize(); return; }
  if (state && event.target.id === 'chat-form') act({ type: 'send', text: document.getElementById('chat-input').value });
});

screen.addEventListener('click', (event) => {
  projectsClick(event);
  const el = state && event.target.closest ? event.target.closest('[data-action]') : null;
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'mic') {
    startMic(window, { onText: (text) => act({ type: 'mic-text', text }), onFail: (code) => act({ type: 'mic-failed', code }), onListening: () => act({ type: 'mic-listening' }) });
    return;
  }
  if (dispatch(state, { type: action, id: el.dataset.id }, CONFIG)) { drawWorkspace(); focusAfter(action, el.dataset.id); }
});

document.addEventListener('keydown', (event) => {
  if (state && handleKey(state, event.key, CONFIG)) { drawWorkspace(); focusAfter('collapse'); }
});

window.addEventListener('hashchange', render);
render();
