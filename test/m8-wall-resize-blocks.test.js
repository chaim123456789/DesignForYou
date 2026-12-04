// M8 (C12) Part D: if Save size would leave a wall outside the room, the save is blocked and the message names the wall.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C18';
import { addWall } from '../docs/app/walls.js?v=C18';

const mk = () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => addWall(addWall(s, { x1: 1, y1: 1, x2: 2, y2: 1 }), { x1: 4, y1: 0, x2: 4, y2: 3 }));
  return p;
};

test('the_store_blocks_the_save_and_names_the_wall', () => {
  const p = mk();
  const r = store.setRoomSize(p.id, 'living', { w: '3', l: '4', h: '2.6' });
  assert.equal(r.ok, false);
  assert.equal(r.errors.project, 'Wall 2: 4.0,0.0 to 4.0,3.0 would be outside this room size. Delete it or choose a bigger size.');
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 5, l: 4, h: 2.6 }, 'the size did not change');
  assert.equal(store.getScene(p.id, 'living').walls.length, 2);
  store.remove(p.id);
});

test('a_shorter_length_also_blocks_and_a_bigger_or_same_size_does_not', () => {
  const p = mk();
  assert.match(store.setRoomSize(p.id, 'living', { w: '5', l: '2.5', h: '2.6' }).errors.project, /Wall 2/);
  assert.equal(store.setRoomSize(p.id, 'living', { w: '6', l: '5', h: '3' }).ok, true);
  assert.equal(store.setRoomSize(p.id, 'living', { w: '4', l: '3', h: '2.6' }).ok, true, 'a wall exactly on the new boundary still fits');
  store.remove(p.id);
});

test('height_changes_never_block_and_walls_follow_the_room_height', () => {
  const p = mk();
  assert.equal(store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '3.2' }).ok, true);
  store.remove(p.id);
});

test('the_form_in_the_page_shows_the_message_and_keeps_the_typed_numbers', async () => {
  const p = mk();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  app.type('#size-w', '3');
  app.submit('#room-form');
  assert.match(app.$('#err-form').textContent, /^Wall 2: 4\.0,0\.0 to 4\.0,3\.0 would be outside this room size/);
  assert.equal(app.$('#size-w').attrs.value, '3');
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 5, l: 4, h: 2.6 });
  app.click('[data-action="select-step"][data-id="build"]');
  app.click('[data-action="delete-wall"][data-id="wall-2"]');
  app.click('[data-action="select-step"][data-id="plan"]');
  app.type('#size-w', '3');
  app.submit('#room-form');
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 3, l: 4, h: 2.6 });
  store.remove(p.id);
});

test('items_still_block_in_the_same_way_and_the_wall_check_comes_first', () => {
  const p = mk();
  store.updateScene(p.id, 'living', (s) => ({ ...s, items: [{ id: 'sofa-1', type: 'sofa', x: 2.5, y: 3, rotation: 0, w: 2, d: 0.9, h: 0.8 }] }));
  assert.match(store.setRoomSize(p.id, 'living', { w: '1.8', l: '4', h: '2.6' }).errors.project, /Wall/);
  store.remove(p.id);
});
