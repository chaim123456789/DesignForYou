// M10 (C14) Part C: the small "Home" label is gone on the Home screen. Every other screen keeps its breadcrumb with a Home link.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadApp } from './helpers/stub-dom.js';
import { breadcrumbHtml } from '../docs/app/views.js?v=C18';
import { breadcrumb } from '../docs/app/routes.js?v=C18';

test('the_breadcrumb_html_for_home_is_empty', () => {
  assert.equal(breadcrumbHtml({ name: 'home' }), '');
});

test('in_the_page_the_breadcrumb_is_empty_on_home_and_the_word_home_is_not_a_label_on_the_screen', async () => {
  const app = await loadApp({ hash: '#/home' });
  assert.equal(app.crumbs.children.length, 0);
  assert.equal(app.crumbs.textContent, '');
  assert.doesNotMatch(app.screen.textContent, /\bHome\b/);
  assert.equal(app.doc.title, 'Home - DesignForYou', 'the page title is not a label and stays');
});

test('every_other_screen_still_starts_its_breadcrumb_with_a_home_link', async () => {
  const app = await loadApp({ hash: '#/home' });
  for (const [hash, trail] of [['#/projects', ['Home', 'Projects']], ['#/profile', ['Home', 'Profile']], ['#/settings', ['Home', 'Settings']], ['#/project/apartment', ['Home', 'Projects', 'Apartment']], ['#/workspace/apartment/living', ['Home', 'Projects', 'Apartment', 'Living']], ['#/nowhere', ['Home', 'Not found', 'Not found']]]) {
    app.go(hash);
    assert.deepEqual(app.crumbs.querySelectorAll('li').map((li) => li.textContent), trail, hash);
    assert.equal(app.crumbs.querySelectorAll('a')[0].attrs.href, '#/home', hash);
  }
});

test('coming_back_to_home_clears_the_trail_again', async () => {
  const app = await loadApp({ hash: '#/projects' });
  assert.equal(app.crumbs.querySelectorAll('li').length, 2);
  app.go('#/home');
  assert.equal(app.crumbs.querySelectorAll('li').length, 0);
});

test('the_route_helper_still_knows_home_and_an_empty_breadcrumb_takes_no_room', () => {
  assert.deepEqual(breadcrumb({ name: 'home' }).map((c) => c.label), ['Home']);
  const css = readFileSync(new URL('../docs/app/app.css', import.meta.url), 'utf8');
  assert.match(css, /#breadcrumb:empty \{ display: none; \}/);
});
