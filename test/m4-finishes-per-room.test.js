// M4 (C8): finishes belong to the room's scene, so Living and Bedroom keep their own.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C11';

test('living_and_bedroom_keep_separate_finishes_after_a_room_switch_and_a_reload', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  for (const r of ['living', 'bedroom']) store.setRoomSize(p.id, r, { w: '4', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="materials"]');
  app.click('[data-action="materials-tab"][data-id="materials"]');
  app.click('[data-action="apply-finish"][data-id="oak"]');
  app.go(`#/workspace/${p.id}/bedroom`);
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.match(app.$('[data-applied="floor"]').textContent, /Floor: None/, 'Bedroom starts with no finish');
  app.click('[data-action="materials-tab"][data-id="materials"]');
  app.click('[data-action="apply-finish"][data-id="beige-carpet"]');
  app.click('[data-action="apply-finish"][data-id="sage"]');
  assert.deepEqual(store.getScene(p.id, 'living').finishes, { floor: 'oak' });
  assert.deepEqual(store.getScene(p.id, 'bedroom').finishes, { floor: 'beige-carpet', wall: 'sage' });
  app.go(`#/workspace/${p.id}/living`);
  app.click('[data-action="select-step"][data-id="materials"]');
  assert.match(app.$('[data-applied="floor"]').textContent, /Floor: Oak/);
  assert.match(app.$('[data-applied="wall"]').textContent, /Walls: None/);
  store.remove(p.id);
});
