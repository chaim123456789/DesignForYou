// M5 (C9): the real app.js against the real app.html: Settings, Reset demo data, No, then Yes, then the Home screen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C20';

test('full_flow_from_the_home_nav_to_a_cleared_home', async () => {
  store.resetAll();
  const app = await loadApp({ hash: '#/projects' });
  store.create({ name: 'Second', rooms: ['bedroom'] });
  app.go('#/profile');
  app.type('#profile-name', 'Kai');
  app.submit('#profile-form');
  app.go('#/home');
  assert.equal(app.$('#welcome').textContent, 'Welcome, Kai');
  app.click('#top-nav a[href="#/settings"]');
  app.go('#/settings');
  app.click('#reset-demo');
  assert.equal(app.doc.activeElement.attrs['data-act'], 'reset-yes', 'the focus moves to the question');
  app.click('[data-act="reset-no"]');
  assert.equal(app.doc.activeElement.id, 'reset-demo');
  assert.equal(store.list().length >= 1, true);
  app.click('#reset-demo');
  app.click('[data-act="reset-yes"]');
  assert.equal(app.location.hash, '#/home');
  assert.equal(app.$('#home-notice').textContent, 'Demo data cleared');
  assert.equal(app.$('#welcome'), null);
  assert.deepEqual(store.list(), []);
  assert.match(app.$('#card-create').textContent, /Create your first project/);
  app.go('#/projects');
  assert.match(app.$('#no-projects').textContent, /^No projects yet\./);
  assert.equal(app.$$('#sample-list li').length, 2, 'the samples are fixed data and stay');
});

test('reset_while_a_sample_copy_exists_removes_the_copy_and_leaves_the_samples_readable', async () => {
  store.resetAll();
  const app = await loadApp({ hash: '#/projects' });
  app.click('[data-act="copy-sample"][data-id="villa"]');
  assert.equal(store.list().length, 1);
  app.go('#/settings');
  app.click('#reset-demo');
  app.click('[data-act="reset-yes"]');
  assert.deepEqual(store.list(), []);
  app.go('#/workspace/villa/living');
  assert.ok(app.$('#plan-svg'), 'the sample still opens');
  assert.equal(app.$('#size-w').disabled, false, 'M15: a sample size can be edited in memory'); // was disabled
});

test('the_buttons_have_no_effect_on_other_pages', async () => {
  store.resetAll();
  store.create({ name: 'Keep', rooms: ['living'] });
  const app = await loadApp({ hash: '#/projects' });
  app.fire(app.$('#create-project'), 'click');
  assert.equal(store.list().length, 1);
  store.resetAll();
});
