// M8 (C12): a wall is added through updateScene and saved with the project.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C13';
import { addWall, buildWall } from '../docs/app/walls.js?v=C13';
import { addItem } from '../docs/app/scene.js?v=C13';

const size = { w: 5, l: 4, h: 2.6 };
const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };
const add = (id, a, b) => { const w = buildWall(a, b, size); return store.updateScene(id, 'living', (s) => addWall(s, w.wall)); };

test('addWall_is_pure_and_gives_each_wall_a_new_id', () => {
  const base = { version: 1, room: 'living', items: [] };
  const a = addWall(base, { x1: 2, y1: 0, x2: 2, y2: 3 });
  assert.deepEqual(a.walls, [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }]);
  assert.equal('walls' in base, false);
  const b = addWall(a, { x1: 0, y1: 1, x2: 2, y2: 1 });
  assert.deepEqual(b.walls.map((w) => w.id), ['wall-1', 'wall-2']);
  assert.equal(a.walls.length, 1);
});

test('the_wall_is_saved_with_the_project_and_survives_a_new_store_on_the_same_storage', () => {
  const d = {};
  const storage = { getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } };
  const st = store.createStore(storage);
  const p = st.create({ name: 'A', rooms: ['living'] }).project;
  st.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  st.updateScene(p.id, 'living', (s) => addWall(s, { x1: 2, y1: 0, x2: 2, y2: 3 }));
  assert.deepEqual(store.createStore(storage).getScene(p.id, 'living').walls, [{ id: 'wall-1', x1: 2, y1: 0, x2: 2, y2: 3 }]);
});

test('items_and_finishes_and_walls_live_together_and_adding_one_keeps_the_others', () => {
  const p = mk();
  store.updateScene(p.id, 'living', (s) => ({ ...s, finishes: { floor: 'oak' } }));
  store.updateScene(p.id, 'living', (s) => addItem(s, 'sofa', 2.5, 3, size));
  add(p.id, { x: 2, y: 0 }, { x: 2, y: 2 });
  store.updateScene(p.id, 'living', (s) => addItem(s, 'rug', 3, 2, size));
  const scene = store.getScene(p.id, 'living');
  assert.equal(scene.items.length, 2);
  assert.deepEqual(scene.finishes, { floor: 'oak' });
  assert.equal(scene.walls.length, 1);
  assert.equal(scene.version, 1);
  store.remove(p.id);
});

test('a_wall_that_does_not_validate_is_refused_by_updateScene_and_nothing_is_saved', () => {
  const p = mk();
  const refused = store.updateScene(p.id, 'living', (s) => addWall(s, { x1: 2, y1: 0, x2: 2, y2: 9 }));
  assert.equal(refused.ok, false);
  assert.equal('walls' in store.getScene(p.id, 'living'), false);
  assert.equal(store.updateScene(p.id, 'living', (s) => addWall(s, { x1: 1, y1: 1, x2: 3, y2: 2 })).ok, false);
  store.remove(p.id);
});

test('a_room_with_no_size_cannot_get_a_wall_and_a_sample_is_read_only', () => {
  const p = store.create({ name: 'No size', rooms: ['living'] }).project;
  assert.equal(add(p.id, { x: 1, y: 1 }, { x: 3, y: 1 }).ok, false);
  assert.equal(store.updateScene('apartment', 'living', (s) => addWall(s, { x1: 1, y1: 1, x2: 3, y2: 1 })).ok, false);
  assert.equal('walls' in store.getScene('apartment', 'living'), false);
  store.remove(p.id);
});

test('the_wall_ids_are_unique_after_a_delete_and_another_add', () => {
  const p = mk();
  add(p.id, { x: 1, y: 1 }, { x: 3, y: 1 });
  add(p.id, { x: 1, y: 2 }, { x: 3, y: 2 });
  store.updateScene(p.id, 'living', (s) => ({ ...s, walls: s.walls.filter((w) => w.id !== 'wall-1') }));
  add(p.id, { x: 1, y: 3 }, { x: 3, y: 3 });
  const ids = store.getScene(p.id, 'living').walls.map((w) => w.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(ids.length, 2);
  store.remove(p.id);
});
