// M11 (C15) Part A: the workspace gets its theme from the project. Apartment is warm, Villa is dark, other projects use the profile style (default warm).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import { themeForProject, sampleTheme } from '../docs/app/theme.js?v=C15';
import { saveProfile } from '../docs/app/profile-store.js?v=C15';
import * as store from '../docs/app/project-store.js?v=C15';

const theme = (app) => app.doc.documentElement.getAttribute('data-theme');

test('the_pure_rule', () => {
  assert.equal(sampleTheme('apartment'), 'warm');
  assert.equal(sampleTheme('villa'), 'dark');
  assert.equal(sampleTheme('sample-living'), 'warm');
  assert.equal(sampleTheme('p123'), null);
  assert.equal(sampleTheme('__proto__'), null);
  assert.equal(themeForProject({ id: 'villa' }, { style: 'warm-timeless' }), 'dark', 'the sample wins over the profile');
  assert.equal(themeForProject({ id: 'apartment' }, { style: 'dark-luxury' }), 'warm');
  assert.equal(themeForProject({ id: 'p1' }, { style: 'dark-luxury' }), 'dark');
  assert.equal(themeForProject({ id: 'p1' }, null), 'warm');
  assert.equal(themeForProject({ id: 'p1', theme: 'dark' }, { style: 'warm-timeless' }), 'dark', 'a stored theme wins over the profile');
  assert.equal(themeForProject({ id: 'p1', theme: 'neon' }, { style: 'dark-luxury' }), 'dark', 'an unknown stored theme is ignored');
  assert.equal(themeForProject(null, { style: 'dark-luxury' }), 'dark');
});

test('apartment_rooms_are_warm_and_villa_rooms_are_dark_whatever_the_profile_says', async () => {
  store.resetAll();
  saveProfile({ name: '', style: 'dark-luxury' });
  for (const hash of ['#/workspace/apartment/living', '#/workspace/apartment/bedroom', '#/workspace/sample-living/living']) assert.equal(theme(await loadApp({ hash })), 'warm', hash);
  saveProfile({ name: '', style: 'warm-timeless' });
  for (const hash of ['#/workspace/villa/living', '#/workspace/villa/bedroom']) assert.equal(theme(await loadApp({ hash })), 'dark', hash);
  store.resetAll();
});

test('a_project_of_your_own_follows_the_profile_and_defaults_to_warm', async () => {
  store.resetAll();
  const p = store.create({ name: 'Mine', rooms: ['living'] }).project;
  assert.equal(theme(await loadApp({ hash: `#/workspace/${p.id}/living` })), 'warm');
  saveProfile({ name: '', style: 'dark-luxury' });
  assert.equal(theme(await loadApp({ hash: `#/workspace/${p.id}/living` })), 'dark');
  saveProfile({ name: '', style: 'not-sure' });
  assert.equal(theme(await loadApp({ hash: `#/workspace/${p.id}/living` })), 'warm');
  store.resetAll();
});

test('the_theme_changes_with_the_route_inside_one_session', async () => {
  store.resetAll();
  const app = await loadApp({ hash: '#/workspace/villa/living' });
  assert.equal(theme(app), 'dark');
  app.go('#/workspace/apartment/living');
  assert.equal(theme(app), 'warm');
  app.go('#/projects');
  assert.equal(theme(app), 'warm', 'outside a workspace the profile decides');
  app.go('#/workspace/villa/bedroom');
  assert.equal(theme(app), 'dark');
  app.go('#/home');
  assert.equal(theme(app), 'warm');
  store.resetAll();
});

test('a_project_theme_is_only_ever_warm_or_dark_in_the_page_and_a_workspace_that_does_not_exist_falls_back', async () => {
  store.resetAll();
  const app = await loadApp({ hash: '#/workspace/ghost/living' });
  assert.ok(['warm', 'dark'].includes(theme(app)));
  store.resetAll();
});
