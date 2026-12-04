// M8 (C12): walls belong to the room's scene, so Living and Bedroom keep their own.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C19';

const at = (x, y) => ({ clientX: 10 + x * 40, clientY: 10 + y * 40 });

test('a_wall_in_living_does_not_show_in_bedroom_and_each_room_lists_its_own', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  for (const r of ['living', 'bedroom']) store.setRoomSize(p.id, r, { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('#build-wall');
  app.fire(app.$('#build-2d #plan-rect'), 'click', at(2, 0));
  app.fire(app.$('#build-2d #plan-rect'), 'click', at(2, 3));
  assert.equal(store.getScene(p.id, 'living').walls.length, 1);
  assert.equal('walls' in store.getScene(p.id, 'bedroom'), false);
  app.go(`#/workspace/${p.id}/bedroom`);
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#no-walls').textContent, 'No walls yet.');
  assert.equal(app.$$('#build-2d .plan-wall').length, 0);
  app.click('#build-wall');
  app.fire(app.$('#build-2d #plan-rect'), 'click', at(1, 1));
  app.fire(app.$('#build-2d #plan-rect'), 'click', at(4, 1));
  assert.deepEqual(store.getScene(p.id, 'bedroom').walls, [{ id: 'wall-1', x1: 1, y1: 1, x2: 4, y2: 1 }]);
  assert.deepEqual(store.getScene(p.id, 'living').walls, [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }]);
  store.remove(p.id);
});

test('wall_mode_does_not_follow_you_to_the_other_room', async () => {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  for (const r of ['living', 'bedroom']) store.setRoomSize(p.id, r, { w: '5', l: '4', h: '2.6' });
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('#build-wall');
  app.go(`#/workspace/${p.id}/bedroom`);
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#build-wall').attrs['aria-pressed'], 'false');
  store.remove(p.id);
});
