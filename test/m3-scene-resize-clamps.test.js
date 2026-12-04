// M3 (C5): when Save size changes the room size, items that fall outside are moved inside. An item bigger than the new room stops the save.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C16';
import { addItem, validateScene } from '../docs/app/scene.js?v=C16';

const BIG = { w: 8, l: 6, h: 2.6 };
function setup() {
  const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project;
  store.setRoomSize(p.id, 'living', { w: '8', l: '6', h: '2.6' });
  store.updateScene(p.id, 'living', (s) => addItem(s, 'sofa', 6.5, 5.4, BIG));
  store.updateScene(p.id, 'living', (s) => addItem(s, 'armchair', 1, 1, BIG));
  store.updateScene(p.id, 'living', (s) => addItem(s, 'rug', 4, 3, BIG));
  return p;
}

test('a_smaller_room_pulls_outside_items_in_and_leaves_inside_items_alone', () => {
  const p = setup();
  const r = store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  assert.equal(r.ok, true);
  const items = store.getScene(p.id, 'living').items;
  assert.deepEqual(items.map((i) => [i.id, i.x, i.y]), [['sofa-1', 4, 3.5], ['armchair-1', 1, 1], ['rug-1', 4, 3]], 'the sofa was outside and moved in; the others already fitted');
  assert.equal(validateScene(store.getScene(p.id, 'living'), { w: 5, l: 4, h: 2.6 }).ok, true);
  store.remove(p.id);
});

test('a_bigger_room_leaves_items_where_they_are', () => {
  const p = setup();
  store.setRoomSize(p.id, 'living', { w: '12', l: '9', h: '3' });
  assert.deepEqual(store.getScene(p.id, 'living').items.map((i) => [i.x, i.y]), [[6.5, 5.4], [1, 1], [4, 3]]);
  store.remove(p.id);
});

test('an_item_bigger_than_the_new_room_stops_the_save_and_nothing_changes', () => {
  const p = setup();
  const r = store.setRoomSize(p.id, 'living', { w: '1.5', l: '1.5', h: '2.6' });
  assert.equal(r.ok, false);
  assert.match(r.errors.project, /bigger than this room size/);
  assert.deepEqual(store.getRoomSize(p.id, 'living'), BIG);
  assert.equal(store.getScene(p.id, 'living').items.length, 3);
  store.remove(p.id);
});

test('a_room_with_no_scene_just_saves_the_size', () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  assert.equal(store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }).ok, true);
  assert.deepEqual(store.getScene(p.id, 'living').items, []);
  store.remove(p.id);
});

test('save_size_in_the_page_moves_the_items_and_redraws_them', async () => {
  const p = setup();
  const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
  assert.equal(app.$$('.plan-item').length, 3);
  app.type('#size-w', '5'); app.type('#size-l', '4'); app.type('#size-h', '2.6');
  app.submit('#room-form');
  const sofa = app.$('[data-item="sofa-1"]');
  assert.equal(sofa.attrs.transform, 'translate(170 150) rotate(0)', 'x 4.0 and y 3.5 at 40 units per metre');
  assert.equal(app.$('#size-status').textContent, 'Size saved');
  app.type('#size-w', '1.5'); app.type('#size-l', '1.5');
  app.submit('#room-form');
  assert.match(app.$('#err-form').textContent, /bigger than this room size/);
  assert.equal(app.$$('.plan-item').length, 3);
  store.remove(p.id);
});
