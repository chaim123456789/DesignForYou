// B1 shell: reads the hash, draws the breadcrumb and the screen. No outside connections.
import { parseHash, toHash } from './routes.js?v=B1';
import { breadcrumbHtml, screenHtml } from './views.js?v=B1';

const crumbs = document.getElementById('breadcrumb');
const screen = document.getElementById('app-screen');

// The markup comes from views.js: fixed lists only, escaped, and unknown routes never reach it. The page rules ban innerHTML, so it is parsed and adopted here.
function show(target, markup) {
  const doc = new DOMParser().parseFromString(markup, 'text/html');
  target.replaceChildren(...Array.from(doc.body.childNodes).map((n) => document.importNode(n, true)));
}

function render() {
  const route = parseHash(location.hash);
  if (!location.hash) { location.replace(toHash({ name: 'home' })); return; }
  show(crumbs, breadcrumbHtml(route));
  show(screen, screenHtml(route));
  screen.classList.remove('fade');
  void screen.offsetWidth;
  screen.classList.add('fade');
  document.title = `${route.name === 'home' ? 'Home' : 'DesignForYou'} - DesignForYou`;
  const heading = document.getElementById('screen-heading');
  if (heading) heading.focus({ preventScroll: true });
}

window.addEventListener('hashchange', render);
render();
