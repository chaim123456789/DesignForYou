// M8 (C12): the Walls list shows each wall with Delete.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C15';
import { addWall, deleteWall, wallLabel } from '../docs/app/walls.js?v=C15';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };

test('wallLabel_reads_wall_n_and_the_points_with_one_decimal', () => {
  assert.equal(wallLabel({ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }, 0), 'Wall 1: 2.0,0.0 to 2.0,3.0');
  assert.equal(wallLabel({ id: 'wall-2', x1: 0.5, y1: 1.25, x2: 3, y2: 1.25 }, 1), 'Wall 2: 0.5,1.3 to 3.0,1.3');
});

test('deleteWall_is_pure_and_drops_the_field_when_the_last_wall_goes', () => {
  const a = addWall(addWall({ version: 1, room: 'living', items: [] }, { x1: 1, y1: 1, x2: 3, y2: 1 }), { x1: 1, y1: 2, x2: 3, y2: 2 });
  const b = deleteWall(a, 'wall-1');
  assert.deepEqual(b.walls.map((w) => w.id), ['wall-2']);
  assert.equal(a.walls.length, 2);
  assert.equal('walls' in deleteWall(b, 'wall-2'), false);
  assert.equal(deleteWall(a, 'ghost'), null);
  assert.equal(deleteWall({ version: 1, room: 'living', items: [] }, 'wall-1'), null);
});

test('the_list_shows_each_wall_with_a_delete_button_and_delete_removes_that_wall_only', async () => {
  const p = mk();
  store.updateScene(p.id, 'living', (s) => addWall(addWall(s, { x1: 2, y1: 0, x2: 2, y2: 3 }), { x1: 0, y1: 1, x2: 2, y2: 1 }));
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  assert.deepEqual(app.$$('#wall-list li').map((li) => li.textContent), ['Wall 1: 2.0,0.0 to 2.0,3.0 Delete', 'Wall 2: 0.0,1.0 to 2.0,1.0 Delete']);
  app.click('[data-action="delete-wall"][data-id="wall-1"]');
  assert.deepEqual(store.getScene(p.id, 'living').walls.map((w) => w.id), ['wall-2']);
  assert.deepEqual(app.$$('#wall-list li').map((li) => li.textContent), ['Wall 1: 0.0,1.0 to 2.0,1.0 Delete'], 'the list is numbered again');
  app.click('[data-action="delete-wall"][data-id="wall-2"]');
  assert.equal(app.$('#no-walls').textContent, 'No walls yet.');
  assert.equal('walls' in store.getScene(p.id, 'living'), false);
  store.remove(p.id);
});

test('the_walls_heading_and_the_empty_message', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.click('[data-action="select-step"][data-id="build"]');
  assert.equal(app.$('#walls h4').textContent, 'Walls');
  assert.equal(app.$('#no-walls').textContent, 'No walls yet.');
  app.click('[data-action="build-view"][data-id="3d"]');
  assert.equal(app.$('#walls h4').textContent, 'Walls', 'the list is there in 3D too');
  store.remove(p.id);
});
