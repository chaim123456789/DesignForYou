// M3 (C6): a room with no size shows "Set the room size in Plan first" and Back to Plan in Build, with no 3D view.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';

test('build_without_a_size_asks_for_the_size_and_has_no_3d', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/bedroom` });
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#build-waiting').textContent, 'Set the room size in Plan first');
  assert.equal(app.$('#back-to-plan').textContent, 'Back to Plan');
  assert.equal(app.$('#build-3d-svg'), null);
  assert.equal(app.$('#build-3d'), null);
  assert.equal(app.$('#build-2d'), null);
  assert.equal(app.$('.view-toggle'), null, 'no 2D | 3D toggle either');
  app.click('#back-to-plan');
  assert.equal(app.$('[data-step="plan"]').hidden, false);
  assert.equal(app.$('#plan-waiting').textContent, 'Waiting for size');
  store.remove(p.id);
});

test('the_living_room_of_the_same_project_does_show_build', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#build-waiting'), null);
  assert.ok(app.$('#build-2d'));
  store.remove(p.id);
});

test('samples_never_wait_in_build', async () => {
  const app = await loadApp({ hash: '#/workspace/villa/bedroom' });
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#build-waiting'), null);
  app.click('[data-action="build-view"][data-id="3d"]');
  assert.equal(app.$$('.b3-item').length, 7);
});
