// B1 and B2 shell: reads the hash, draws the breadcrumb and the screen, and handles the ribbon, steps and Expand buttons. No outside connections.
import { parseHash, toHash } from './routes.js?v=design-tokens-only';
import { breadcrumbHtml, screenHtml } from './views.js?v=design-tokens-only';
import { CONFIG } from './config.js?v=design-tokens-only';
import { startMic } from './chat.js?v=design-tokens-only';
import { createState, dispatch, handleKey } from './workspace-state.js?v=design-tokens-only';
import { loadTheme } from '../workspace/store.js?v=design-tokens-only';

// The theme is the one already chosen with the existing switch (dark or light, kept in this browser). No new switch: only the saved choice is applied.
document.documentElement.setAttribute('data-theme', loadTheme());

const crumbs = document.getElementById('breadcrumb');
const screen = document.getElementById('app-screen');
let route = { name: 'home' };
let state = null;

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
  state = route.name === 'workspace' ? createState(CONFIG) : null;
  show(crumbs, breadcrumbHtml(route));
  show(screen, screenHtml(route, { state, config: CONFIG, savedProjects: [] }));
  screen.classList.remove('fade');
  void screen.offsetWidth;
  screen.classList.add('fade');
  document.title = `${route.name === 'home' ? 'Home' : 'DesignForYou'} - DesignForYou`;
  const heading = document.getElementById('screen-heading');
  if (heading) heading.focus({ preventScroll: true });
}

function act(action) {
  if (state && dispatch(state, action, CONFIG)) { drawWorkspace(); focusAfter(action.type, action.id); }
}

// Typing is remembered as it happens, so the words survive a redraw (for example when Expand is pressed).
screen.addEventListener('input', (event) => {
  if (state && event.target.id === 'chat-input') state.chat.draft = event.target.value;
});

screen.addEventListener('submit', (event) => {
  event.preventDefault();
  if (state && event.target.id === 'chat-form') act({ type: 'send', text: document.getElementById('chat-input').value });
});

screen.addEventListener('click', (event) => {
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
