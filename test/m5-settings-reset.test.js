// M5 (C9) Part D: "Reset demo data" asks "Delete everything? Yes / No" in place (no window.confirm). Yes clears the demo data and goes Home.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C10';
import { saveProfile, getProfile } from '../docs/app/profile-store.js?v=C10';

const seed = () => { store.resetAll(); store.create({ name: 'Flat', rooms: ['living'] }); saveProfile({ name: 'Lena', style: 'dark-luxury' }); };

test('the_button_asks_in_place_and_does_not_use_a_browser_dialog', async () => {
  seed();
  globalThis.confirm = () => { throw new Error('window.confirm was called'); };
  const app = await loadApp({ hash: '#/settings' });
  assert.equal(app.$('#reset-demo').textContent, 'Reset demo data');
  assert.equal(app.$('#reset-confirm'), null);
  app.click('#reset-demo');
  assert.match(app.$('#reset-confirm').textContent, /^Delete everything\? Yes No$/);
  assert.deepEqual(app.$$('#reset-confirm button').map((b) => b.textContent), ['Yes', 'No']);
  assert.equal(app.$('#reset-demo'), null);
  assert.equal(store.list().length, 1, 'nothing is deleted yet');
  delete globalThis.confirm;
  store.resetAll();
});

test('no_closes_the_question_and_keeps_everything', async () => {
  seed();
  const app = await loadApp({ hash: '#/settings' });
  app.click('#reset-demo');
  app.click('[data-act="reset-no"]');
  assert.equal(app.$('#reset-confirm'), null);
  assert.ok(app.$('#reset-demo'));
  assert.equal(store.list().length, 1);
  assert.equal(getProfile().name, 'Lena');
  store.resetAll();
});

test('yes_clears_projects_and_profile_goes_home_and_says_demo_data_cleared', async () => {
  seed();
  const app = await loadApp({ hash: '#/settings' });
  app.click('#reset-demo');
  app.click('[data-act="reset-yes"]');
  assert.equal(app.location.hash, '#/home');
  assert.equal(app.$('#home-notice').textContent, 'Demo data cleared');
  assert.deepEqual(store.list(), []);
  assert.equal(getProfile(), null);
  assert.equal(app.storage.getItem('dfy.projects.v1'), null);
  assert.equal(app.storage.getItem('dfy.profile.v1'), null);
  assert.match(app.$('#card-create').textContent, /Create your first project/);
  assert.equal(app.$('#welcome'), null);
  assert.match(app.$('#card-profile').textContent, /Start your profile/);
});

test('the_notice_shows_once', async () => {
  seed();
  const app = await loadApp({ hash: '#/settings' });
  app.click('#reset-demo');
  app.click('[data-act="reset-yes"]');
  app.go('#/projects'); app.go('#/home');
  assert.equal(app.$('#home-notice'), null);
});

test('resetAll_also_works_when_storage_is_missing_by_clearing_memory', () => {
  const memoryOnly = store.createStore(null);
  memoryOnly.create({ name: 'M', rooms: ['living'] });
  assert.equal(memoryOnly.list().length, 1);
  memoryOnly.clearMemory();
  assert.deepEqual(memoryOnly.list(), []);
  assert.deepEqual(store.resetAll(null), []);
  assert.deepEqual(store.resetAll({ get length() { throw new Error('no'); } }), [], 'a storage that cannot be read does not crash it');
});
