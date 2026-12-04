// M4 (C8) Part B: the optional finishes field of a scene. The scene version stays 1; ids are checked when present.
import test from 'node:test';
import assert from 'node:assert/strict';
import { validateFinishes } from '../docs/app/finishes.js?v=C11';
import { validateScene, emptyScene, VERSION } from '../docs/app/scene.js?v=C11';
import { createStore } from '../docs/app/project-store.js?v=C11';

const size = { w: 5, l: 4, h: 2.6 };
const fake = () => { const d = {}; return { getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } }; };

test('a_scene_without_finishes_is_still_valid_and_the_version_is_still_1', () => {
  assert.equal(VERSION, 1);
  assert.deepEqual(validateScene(emptyScene('living'), size), { ok: true, errors: [] });
  assert.equal('finishes' in emptyScene('living'), false);
});

test('known_ids_of_the_right_kind_pass_and_partial_finishes_pass', () => {
  assert.equal(validateFinishes({ floor: 'oak', wall: 'sage' }).ok, true);
  assert.equal(validateFinishes({ floor: 'oak' }).ok, true);
  assert.equal(validateFinishes({}).ok, true);
  assert.equal(validateScene({ ...emptyScene('bedroom'), finishes: { wall: 'navy' } }, size).ok, true);
});

test('unknown_ids_wrong_kinds_extra_keys_and_non_objects_fail', () => {
  assert.equal(validateFinishes({ floor: 'purple' }).ok, false);
  assert.equal(validateFinishes({ floor: 'sage' }).ok, false, 'a wall material as the floor');
  assert.equal(validateFinishes({ wall: 'oak' }).ok, false, 'a floor material as the wall');
  assert.equal(validateFinishes({ ceiling: 'oak' }).ok, false);
  for (const bad of [null, 'oak', [], 3]) assert.equal(validateFinishes(bad).ok, false);
  assert.equal(validateScene({ ...emptyScene('living'), finishes: { floor: 'nope' } }, size).ok, false);
  assert.equal(validateScene({ ...emptyScene('living'), finishes: null }, size).ok, false);
});

test('the_store_refuses_a_bad_finishes_value_and_keeps_the_old_scene', () => {
  const st = createStore(fake());
  const p = st.create({ name: 'A', rooms: ['living'] }).project;
  st.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  const made = st.updateScene(p.id, 'living', (s) => ({ ...s, finishes: { floor: 'nope' } }));
  assert.equal(made.ok, false);
  assert.equal('finishes' in st.getScene(p.id, 'living'), false);
});

test('a_stored_scene_with_bad_finishes_is_dropped_on_load_not_crashed_on', () => {
  const data = {};
  const storage = { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } };
  const st = createStore(storage);
  const p = st.create({ name: 'A', rooms: ['living'] }).project;
  st.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  st.updateScene(p.id, 'living', (s) => ({ ...s, finishes: { floor: 'oak' } }));
  const key = Object.keys(data)[0];
  const stored = JSON.parse(data[key]);
  stored[0].scenes.living.finishes = { floor: 'nope' };
  data[key] = JSON.stringify(stored);
  assert.deepEqual(createStore(storage).getScene(p.id, 'living'), emptyScene('living'));
});
