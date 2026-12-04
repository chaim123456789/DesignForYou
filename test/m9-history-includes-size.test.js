// M9 (C13): the M6 history was extended, not rewritten. An entry is { scene } or { scene, size }; every M6 behaviour is the same.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as store from '../docs/app/project-store.js?v=C13';
import { addItem } from '../docs/app/scene.js?v=C13';

const SIZE = { w: 5, l: 4, h: 2.6 };
const mk = () => { const p = store.create({ name: 'Flat', rooms: ['living', 'bedroom'] }).project; for (const r of ['living', 'bedroom']) store.setRoomSize(p.id, r, { w: '5', l: '4', h: '2.6' }); return p; };

test('the_limit_is_still_30_and_a_plan_change_counts_as_one_step', () => {
  assert.equal(store.HISTORY_LIMIT, 30);
  const p = mk();
  for (let i = 0; i < 29; i += 1) store.updateScene(p.id, 'living', (s) => ({ ...s, finishes: { floor: i % 2 ? 'oak' : 'walnut' } }));
  store.changePlan(p.id, 'living', { w: '6', l: '5', h: '3' });
  store.updateScene(p.id, 'living', (s) => ({ ...s, finishes: { floor: 'light-stone' } }));
  let n = 0; while (store.undo(p.id, 'living').ok) n += 1;
  assert.equal(n, 30);
  store.remove(p.id);
});

test('history_is_still_per_room_and_a_sample_still_has_none', () => {
  const p = mk();
  store.changePlan(p.id, 'living', { w: '6', l: '5', h: '3' });
  assert.equal(store.canUndo(p.id, 'living'), true);
  assert.equal(store.canUndo(p.id, 'bedroom'), false);
  assert.deepEqual(store.getRoomSize(p.id, 'bedroom'), { w: 5, l: 4, h: 2.6 });
  assert.equal(store.changePlan('apartment', 'living', { w: '6', l: '5', h: '3' }).ok, false);
  assert.equal(store.canUndo('apartment', 'living'), false);
  store.remove(p.id);
});

test('a_plan_change_clears_redo_like_any_other_change', () => {
  const p = mk();
  store.updateScene(p.id, 'living', (s) => addItem(s, 'sofa', 2.5, 3, SIZE));
  store.undo(p.id, 'living');
  assert.equal(store.canRedo(p.id, 'living'), true);
  store.changePlan(p.id, 'living', { w: '6', l: '5', h: '3' });
  assert.equal(store.canRedo(p.id, 'living'), false);
  store.remove(p.id);
});

test('save_size_is_still_outside_history_and_still_drops_it', () => {
  const p = mk();
  store.updateScene(p.id, 'living', (s) => addItem(s, 'sofa', 2.5, 3, SIZE));
  store.changePlan(p.id, 'living', { w: '6', l: '5', h: '3' });
  store.setRoomSize(p.id, 'living', { w: '7', l: '6', h: '3' });
  assert.equal(store.canUndo(p.id, 'living'), false);
  store.remove(p.id);
});

test('the_history_is_still_memory_only_and_the_saved_data_has_no_history_or_size_copy', () => {
  const d = {};
  const storage = { getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } };
  const st = store.createStore(storage);
  const p = st.create({ name: 'A', rooms: ['living'] }).project;
  st.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  st.changePlan(p.id, 'living', { w: '6', l: '5', h: '3' });
  assert.equal(JSON.stringify(d).includes('undo'), false);
  assert.equal(store.createStore(storage).canUndo(p.id, 'living'), false);
});

test('the_history_code_was_extended_in_place_a_step_with_a_size_restores_both', () => {
  const src = readFileSync(new URL('../docs/app/project-store.js', import.meta.url), 'utf8');
  assert.match(src, /entry\.size/);
  assert.match(src, /function stepHistory/);
  assert.match(src, /h\.undo\.push\(\{ scene: before \}\)/, 'a normal change still records the scene only');
  assert.match(src, /h\.undo\.push\(\{ scene: before, size: \{ \.\.\.oldSize \} \}\)/, 'a plan change records the old size too');
});
