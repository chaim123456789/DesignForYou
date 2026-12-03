// Category B1: the app shell. Home, Projects, Project folder, Workspace, a breadcrumb, and six labelled placeholders.
// What these tests CANNOT show: how the pages look, the layout at real sizes, the fade. Pending owner check in a real browser.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readDoc } from '../test-helpers/fake-page.js';
import { parseHash, toHash, parentRoute, breadcrumb } from '../docs/app/routes.js?v=design-tokens-only';
import { screenHtml, breadcrumbHtml } from '../docs/app/views.js?v=design-tokens-only';

const count = (html, re) => (html.match(re) || []).length;

test('routes_resolve_home_projects_folder_workspace', () => {
  assert.deepEqual(parseHash('#/home'), { name: 'home' });
  assert.deepEqual(parseHash(''), { name: 'home' });
  assert.deepEqual(parseHash('#/projects'), { name: 'projects' });
  assert.deepEqual(parseHash('#/project/villa'), { name: 'project', project: 'villa' });
  assert.deepEqual(parseHash('#/workspace/apartment/bedroom'), { name: 'workspace', project: 'apartment', room: 'bedroom' });
  for (const bad of ['#/project/castle', '#/workspace/villa/kitchen', '#/workspace/villa', '#/nope', '#/projects/x']) {
    assert.equal(parseHash(bad).name, 'notfound', bad);
  }
  for (const hash of ['#/home', '#/projects', '#/project/apartment', '#/workspace/villa/living']) {
    assert.equal(toHash(parseHash(hash)), hash);
  }
  // C1: the old "Open projects" button is replaced by the top nav and two cards; Projects is still one click away.
  assert.match(screenHtml({ name: 'home' }), /<a href="#\/projects">Projects<\/a>/);
  assert.match(screenHtml({ name: 'home' }), /id="card-create" href="#\/projects\?new"/);
});

test('breadcrumb_goes_back_one_level', () => {
  const ws = parseHash('#/workspace/villa/bedroom');
  assert.deepEqual(parentRoute(ws), { name: 'project', project: 'villa' });
  assert.deepEqual(parentRoute(parentRoute(ws)), { name: 'projects' });
  assert.deepEqual(parentRoute(parseHash('#/projects')), { name: 'home' });
  assert.deepEqual(breadcrumb(ws).map((c) => [c.label, c.hash, c.current]), [
    ['Home', '#/home', false],
    ['Projects', '#/projects', false],
    ['Villa', '#/project/villa', false],
    ['Bedroom', '#/workspace/villa/bedroom', true],
  ]);
  const html = breadcrumbHtml(ws);
  assert.equal(count(html, /<a href=/g), 3);
  assert.match(html, /<li aria-current="page">Bedroom<\/li>/);
  assert.deepEqual(breadcrumb({ name: 'home' }).map((c) => c.label), ['Home']);
});

test('projects_list_has_exactly_two_samples', () => {
  // C2: Projects lists stored projects only. With an empty store there are no cards, and the static samples (Apartment, Villa) are not listed.
  const html = screenHtml({ name: 'projects' });
  assert.equal(count(html, /class="app-card"/g), 0);
  assert.doesNotMatch(/<section id="your-projects"[\s\S]*?<\/section>/.exec(html)[0], /Apartment|Villa/, 'M2: Apartment and Villa are under Sample projects, not Your projects');
});

test('folder_shows_living_and_bedroom_only', () => {
  for (const id of ['apartment', 'villa']) {
    const html = screenHtml({ name: 'project', project: id });
    assert.equal(count(html, /class="app-card"/g), 2);
    assert.deepEqual([...html.matchAll(/<strong>([^<]*)<\/strong>/g)].map((m) => m[1]), ['Living', 'Bedroom']);
    assert.ok(html.includes(`href="#/workspace/${id}/living"`) && html.includes(`href="#/workspace/${id}/bedroom"`));
  }
});

test('workspace_has_six_placeholders', () => {
  // B3 rule: still exactly six boxes with the same labels. Only the three unfilled boxes say "Placeholder — built later"; Ribbon, Steps bar and Chat hold the real ribbon, steps and chat panel.
  const html = screenHtml({ name: 'workspace', project: 'apartment', room: 'living' });
  assert.deepEqual([...html.matchAll(/<h2>([^<]*)<\/h2>/g)].map((m) => m[1]), ['Ribbon', 'Steps bar', '2D/3D area', 'Agents', 'Chat', 'Libraries']);
  assert.equal(count(html, /data-box=/g), 6);
  assert.equal(count(html, /<p>Placeholder — built later<\/p>/g), 3);
  for (const label of ['2D/3D area', 'Agents', 'Libraries']) {
    const box = new RegExp(`<section[^>]*aria-label="${label}"[^>]*>[\\s\\S]*?</section>`).exec(html)[0];
    assert.match(box, /<p>Placeholder — built later<\/p>/, label);
  }
  for (const label of ['Ribbon', 'Steps bar', 'Chat']) {
    const box = new RegExp(`<section[^>]*aria-label="${label}"[^>]*>[\\s\\S]*?</section>`).exec(html)[0];
    assert.doesNotMatch(box, /Placeholder/, label);
  }
  assert.match(html, /data-action="select-tab"/);
  assert.match(html, /data-action="select-step"/);
  assert.match(html, /id="chat-form"/);
});

test('B1: the page uses one cache tag on every local script and style link, and has no outside link', () => {
  const html = readDoc('app.html');
  const links = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(links.length, 3);
  // One shared cache tag (B1, B2, B3 ...) on every link, so a later category can bump it without editing this test.
  for (const l of links) assert.match(l, /\?v=[\w-]+$/, l);
  assert.equal(new Set(links.map((l) => l.split('?v=')[1])).size, 1);
  assert.doesNotMatch(html, /https?:\/\//);
  assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)/);
});
