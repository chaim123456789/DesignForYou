// M6 (C10) Part B: every change made through updateScene pushes the previous scene. Undo and Redo restore scenes (finishes too) and add nothing to the history.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C20';
import { addItem, deleteItem, roomCentre } from '../docs/app/scene.js?v=C20';
import { applyFinish } from '../docs/app/finishes.js?v=C20';

const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project; store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' }); return p; };
const add = (id, type) => store.updateScene(id, 'living', (s) => addItem(s, type, roomCentre({ w: 5, l: 4 }).x, roomCentre({ w: 5, l: 4 }).y, { w: 5, l: 4, h: 2.6 }));

test('nothing_to_undo_at_first_and_undo_goes_back_one_change_at_a_time', () => {
  const p = mk();
  assert.equal(store.canUndo(p.id, 'living'), false);
  assert.equal(store.undo(p.id, 'living').ok, false);
  add(p.id, 'sofa'); add(p.id, 'rug');
  assert.equal(store.canUndo(p.id, 'living'), true);
  assert.deepEqual(store.undo(p.id, 'living').scene.items.map((i) => i.type), ['sofa']);
  assert.deepEqual(store.getScene(p.id, 'living').items.map((i) => i.type), ['sofa']);
  store.undo(p.id, 'living');
  assert.deepEqual(store.getScene(p.id, 'living').items, []);
  assert.equal(store.canUndo(p.id, 'living'), false);
  store.remove(p.id);
});

test('redo_goes_forward_and_undo_and_redo_do_not_add_to_the_history', () => {
  const p = mk();
  add(p.id, 'sofa'); add(p.id, 'rug');
  store.undo(p.id, 'living'); store.undo(p.id, 'living');
  assert.equal(store.canRedo(p.id, 'living'), true);
  store.redo(p.id, 'living');
  assert.deepEqual(store.getScene(p.id, 'living').items.map((i) => i.type), ['sofa']);
  store.redo(p.id, 'living');
  assert.deepEqual(store.getScene(p.id, 'living').items.map((i) => i.type), ['sofa', 'rug']);
  assert.equal(store.canRedo(p.id, 'living'), false);
  let undos = 0; while (store.undo(p.id, 'living').ok) undos += 1;
  assert.equal(undos, 2, 'still exactly the two real changes');
  store.remove(p.id);
});

test('a_new_change_clears_redo', () => {
  const p = mk();
  add(p.id, 'sofa'); store.undo(p.id, 'living');
  assert.equal(store.canRedo(p.id, 'living'), true);
  add(p.id, 'rug');
  assert.equal(store.canRedo(p.id, 'living'), false);
  store.remove(p.id);
});

test('finishes_are_part_of_the_history', () => {
  const p = mk();
  store.updateScene(p.id, 'living', (s) => applyFinish(s, 'oak'));
  store.updateScene(p.id, 'living', (s) => applyFinish(s, 'navy'));
  store.undo(p.id, 'living');
  assert.deepEqual(store.getScene(p.id, 'living').finishes, { floor: 'oak' });
  store.undo(p.id, 'living');
  assert.equal('finishes' in store.getScene(p.id, 'living'), false);
  store.redo(p.id, 'living');
  assert.deepEqual(store.getScene(p.id, 'living').finishes, { floor: 'oak' });
  store.remove(p.id);
});

test('a_change_that_does_nothing_adds_no_history_and_a_refused_change_adds_none_either', () => {
  const p = mk();
  store.updateScene(p.id, 'living', () => null);
  store.updateScene(p.id, 'living', (s) => ({ ...s, finishes: { floor: 'nope' } }));
  assert.equal(store.canUndo(p.id, 'living'), false);
  add(p.id, 'sofa');
  store.updateScene(p.id, 'living', (s) => deleteItem(s, 'ghost'));
  store.undo(p.id, 'living');
  assert.equal(store.canUndo(p.id, 'living'), false, 'only the one real change was recorded');
  store.remove(p.id);
});

test('the_history_is_in_memory_only_a_new_store_on_the_same_storage_has_none', () => {
  const d = {};
  const storage = { getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } };
  const a = store.createStore(storage);
  const p = a.create({ name: 'A', rooms: ['living'] }).project;
  a.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  a.updateScene(p.id, 'living', (s) => applyFinish(s, 'oak'));
  assert.equal(a.canUndo(p.id, 'living'), true);
  assert.equal(store.createStore(storage).canUndo(p.id, 'living'), false);
  assert.equal(JSON.stringify(d).includes('undo'), false, 'nothing of the history is written');
});

test('a_room_size_change_is_not_in_the_history_and_drops_the_old_steps_that_may_not_fit', () => {
  const p = mk();
  add(p.id, 'sofa');
  store.setRoomSize(p.id, 'living', { w: '6', l: '5', h: '2.6' });
  assert.equal(store.canUndo(p.id, 'living'), false);
  assert.deepEqual(store.getRoomSize(p.id, 'living'), { w: 6, l: 5, h: 2.6 });
  store.remove(p.id);
});
