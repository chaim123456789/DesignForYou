// B1 and B2 shell: reads the hash, draws the breadcrumb and the screen, and handles the ribbon, steps and Expand buttons. No outside connections.
import { parseHash, toHash } from './routes.js?v=B1';
import { breadcrumbHtml, screenHtml } from './views.js?v=B2';
import { CONFIG } from './config.js?v=B2';
import { createState, dispatch, handleKey } from './workspace-state.js?v=B2';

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
}

function focusAfter(action, id) {
  const next = { expand: '[data-action="collapse"]', collapse: '[data-action="expand"]', 'toggle-ribbon': '[data-action="toggle-ribbon"]' }[action]
    || `[data-action="${action}"][data-id="${id}"]`;
  const el = document.querySelector(next);
  if (el) el.focus({ preventScroll: true });
}

function render() {
  if (!location.hash) { location.replace(toHash({ name: 'home' })); return; }
  route = parseHash(location.hash);
  state = route.name === 'workspace' ? createState(CONFIG) : null;
  show(crumbs, breadcrumbHtml(route));
  show(screen, screenHtml(route, { state, config: CONFIG }));
  screen.classList.remove('fade');
  void screen.offsetWidth;
  screen.classList.add('fade');
  document.title = `${route.name === 'home' ? 'Home' : 'DesignForYou'} - DesignForYou`;
  const heading = document.getElementById('screen-heading');
  if (heading) heading.focus({ preventScroll: true });
}

screen.addEventListener('click', (event) => {
  const el = state && event.target.closest ? event.target.closest('[data-action]') : null;
  if (!el) return;
  const action = el.dataset.action;
  if (dispatch(state, { type: action, id: el.dataset.id }, CONFIG)) { drawWorkspace(); focusAfter(action, el.dataset.id); }
});

document.addEventListener('keydown', (event) => {
  if (state && handleKey(state, event.key, CONFIG)) { drawWorkspace(); focusAfter('collapse'); }
});

window.addEventListener('hashchange', render);
render();
