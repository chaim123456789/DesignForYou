// M3 Part 0: the REAL docs/app/app.js, run against a small stand-in page built from the REAL docs/app.html. Each route shows the right screen.
// Not a browser: no layout, no real events. See test/helpers/stub-dom.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';

test('home_shows_the_home_screen_and_sets_the_title', async () => {
  const app = await loadApp({ hash: '#/home' });
  assert.match(app.screen.textContent, /DesignForYou/);
  assert.ok(app.$('#top-nav') && app.$('#card-create'));
  assert.equal(app.$('#card-create').textContent, 'Create your first project');
  assert.equal(app.doc.title, 'Home - DesignForYou');
  assert.equal(app.doc.documentElement.getAttribute('data-theme'), 'warm'); // M10: no profile style gives the warm theme
});

test('an_empty_hash_goes_to_home', async () => {
  const app = await loadApp({ hash: '' });
  assert.equal(app.location.hash, '#/home');
});

test('projects_profile_settings_and_not_found_screens', async () => {
  const app = await loadApp({ hash: '#/projects' });
  assert.equal(app.$('#screen-heading').textContent, 'Projects');
  assert.ok(app.$('#your-projects') && app.$('#sample-projects'));
  app.go('#/profile');
  assert.equal(app.$('#screen-heading').textContent, 'Profile');
  app.go('#/settings');
  assert.equal(app.$('#screen-heading').textContent, 'Settings');
  app.go('#/nowhere');
  assert.equal(app.$('#screen-heading').textContent, 'Page not found');
  app.go('#/project/castle');
  assert.equal(app.$('#screen-heading').textContent, 'Project not found');
});

test('project_and_workspace_screens', async () => {
  const app = await loadApp({ hash: '#/project/apartment' });
  assert.equal(app.$('#screen-heading').textContent, 'Apartment');
  assert.deepEqual(app.$$('#room-list a').map((a) => a.attrs.href), ['#/workspace/apartment/living', '#/workspace/apartment/bedroom']);
  app.go('#/workspace/villa/bedroom');
  assert.equal(app.$('#screen-heading').textContent, 'Villa: Bedroom');
  assert.ok(app.$('#workspace-wrap') && app.$('[data-region="plan2d"]'));
  assert.equal(app.$('#sample-note').textContent, 'Sample project');
});

test('the_breadcrumb_follows_the_route', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  assert.deepEqual(app.crumbs.querySelectorAll('li').map((li) => li.textContent), ['Home', 'Projects', 'Apartment', 'Living']);
  app.go('#/home');
  assert.deepEqual(app.crumbs.querySelectorAll('li').map((li) => li.textContent), [], 'M10: the small Home label is gone on Home');
});

test('a_new_route_resets_the_workspace_state', async () => {
  const app = await loadApp({ hash: '#/workspace/apartment/living' });
  app.click('[data-action="toggle-chat"]');
  assert.equal(app.$('#workspace-wrap').attrs['data-chat'], 'open');
  app.go('#/workspace/apartment/bedroom');
  assert.equal(app.$('#workspace-wrap').attrs['data-chat'], 'closed');
});
