// M6 (C10) Part B: the history keeps at most 30 steps.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../docs/app/project-store.js?v=C16';
import { applyFinish, clearFinish } from '../docs/app/finishes.js?v=C16';

test('the_limit_is_30', () => assert.equal(store.HISTORY_LIMIT, 30));

test('after_35_changes_exactly_30_undos_work_and_the_oldest_5_are_gone', () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const ids = ['oak', 'walnut', 'light-stone', 'dark-stone', 'grey-tile', 'beige-carpet'];
  for (let i = 0; i < 35; i += 1) store.updateScene(p.id, 'living', (s) => (i % 2 === 0 ? applyFinish(s, ids[(i / 2) % 6 | 0]) : clearFinish(s, 'floor')));
  let n = 0;
  while (store.undo(p.id, 'living').ok) n += 1;
  assert.equal(n, 30);
  assert.equal(store.canUndo(p.id, 'living'), false);
  assert.deepEqual(store.getScene(p.id, 'living').finishes, { floor: ids[2] }, 'back to the state after change number 5');
  let r = 0;
  while (store.redo(p.id, 'living').ok) r += 1;
  assert.equal(r, 30);
  store.remove(p.id);
});

test('a_few_changes_are_all_kept_and_the_limit_does_not_cut_them', () => {
  const p = store.create({ name: 'Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  for (const id of ['oak', 'walnut', 'sand']) store.updateScene(p.id, 'living', (s) => applyFinish(s, id));
  let n = 0; while (store.undo(p.id, 'living').ok) n += 1;
  assert.equal(n, 3);
  store.remove(p.id);
});
